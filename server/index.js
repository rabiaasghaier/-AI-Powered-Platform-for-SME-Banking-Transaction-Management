import express from 'express';
import cors from 'cors';
import fetch from 'node-fetch';
import { PythonShell } from 'python-shell';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const app = express();
const port = 8000;

app.use(cors());
app.use(express.json());

// Configuration TrueLayer
const CLIENT_ID = "sandbox-projetpme-4314f3";
const CLIENT_SECRET = "4c46b2da-e33e-4858-8fc1-c9fb71409752";
const REDIRECT_URI = "http://localhost:8000/callback";

// Route pour obtenir l'URL d'authentification
app.get('/api/auth-url', (req, res) => {
    try {
        const scope = "info accounts balance cards transactions direct_debits standing_orders offline_access";
        const authUrl = `https://auth.truelayer-sandbox.com/?` +
            `response_type=code` +
            `&client_id=${CLIENT_ID}` +
            `&scope=${encodeURIComponent(scope)}` +
            `&redirect_uri=${encodeURIComponent(REDIRECT_URI)}` +
            `&providers=uk-cs-mock%20uk-ob-all%20uk-oauth-all`;

        console.log('URL d\'authentification générée:', authUrl);
        res.json({ authUrl });
    } catch (error) {
        console.error('Erreur lors de la génération de l\'URL:', error);
        res.status(500).json({ error: 'Erreur lors de la génération de l\'URL d\'authentification' });
    }
});

// Route pour gérer le callback de TrueLayer
app.get('/callback', async (req, res) => {
    const code = req.query.code;
    console.log('Code reçu dans le callback:', code);
    
    try {
        // Échanger le code contre un token
        const tokenResponse = await fetch('https://auth.truelayer-sandbox.com/connect/token', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded',
                'Accept': 'application/json'
            },
            body: new URLSearchParams({
                grant_type: 'authorization_code',
                client_id: CLIENT_ID,
                client_secret: CLIENT_SECRET,
                redirect_uri: REDIRECT_URI,
                code: code
            }).toString()
        });

        const tokenData = await tokenResponse.json();
        console.log('Token obtenu:', tokenData);

        if (tokenData.access_token) {
            // Exécuter le script Python avec le token
            let options = {
                mode: 'text',
                pythonPath: 'python',
                pythonOptions: ['-u'],
                scriptPath: join(__dirname, 'scripts'),
                args: [tokenData.access_token, code]
            };

            const pythonResult = await new Promise((resolve, reject) => {
                PythonShell.run('process_truelayer.py', options, (err, results) => {
                    if (err) reject(err);
                    else resolve(results);
                });
            });

            // Stocker les données pour une récupération ultérieure
            const bankingData = JSON.parse(pythonResult[0]);
            
            // Rediriger vers la page de tableau de bord avec les données en paramètre
            res.redirect(`http://localhost:3000/dashboard?data=${encodeURIComponent(JSON.stringify(bankingData))}`);
        } else {
            console.error('Erreur token:', tokenData);
            res.redirect(`http://localhost:3000/error?message=${encodeURIComponent('Erreur lors de l\'obtention du token')}`);
        }
    } catch (error) {
        console.error('Erreur lors de l\'échange du code:', error);
        res.redirect(`http://localhost:3000/error?message=${encodeURIComponent('Erreur lors du traitement du code d\'autorisation')}`);
    }
});

// Route pour traiter le code d'autorisation
app.post('/api/process-auth', async (req, res) => {
    const { code } = req.body;
    console.log('Code reçu pour traitement:', code);

    try {
        // Échanger le code contre un token
        const tokenResponse = await fetch('https://auth.truelayer-sandbox.com/connect/token', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded',
                'Accept': 'application/json'
            },
            body: new URLSearchParams({
                grant_type: 'authorization_code',
                client_id: CLIENT_ID,
                client_secret: CLIENT_SECRET,
                redirect_uri: REDIRECT_URI,
                code: code
            }).toString()
        });

        const tokenData = await tokenResponse.json();
        console.log('Token obtenu:', tokenData);

        if (tokenData.access_token) {
            // Exécuter le script Python avec le token
            let options = {
                mode: 'text',
                pythonPath: 'python',
                pythonOptions: ['-u'],
                scriptPath: join(__dirname, 'scripts'),
                args: [code, tokenData.access_token]
            };

            const pythonResult = await new Promise((resolve, reject) => {
                PythonShell.run('process_truelayer.py', options, (err, results) => {
                    if (err) reject(err);
                    else resolve(results);
                });
            });

            console.log('Résultat du script Python:', pythonResult);

            // Simuler des données bancaires pour le test
            const mockData = {
                accounts: [{
                    account_id: "acc_123",
                    display_name: "Compte courant",
                    account_type: "CURRENT",
                    currency: "EUR",
                    current_balance: 1500.00
                }],
                transactions: [
                    {
                        transaction_id: "tx_1",
                        timestamp: new Date().toISOString(),
                        description: "Paiement Test",
                        amount: -50.00,
                        currency: "EUR"
                    }
                ]
            };

            res.json({ 
                success: true, 
                data: mockData 
            });
        } else {
            console.error('Erreur token:', tokenData);
            res.status(400).json({ error: 'Erreur lors de l\'obtention du token', details: tokenData });
        }
    } catch (error) {
        console.error('Erreur lors de l\'échange du code:', error);
        res.status(500).json({ error: 'Erreur lors de l\'échange du code d\'autorisation' });
    }
});

// Route pour obtenir les données bancaires
app.get('/api/banking-data', async (req, res) => {
    try {
        // Pour le test, retourner des données simulées
        const mockData = {
            accounts: [{
                account_id: "acc_123",
                display_name: "Compte courant",
                account_type: "CURRENT",
                currency: "EUR",
                current_balance: 1500.00
            }],
            transactions: [
                {
                    transaction_id: "tx_1",
                    timestamp: new Date().toISOString(),
                    description: "Paiement Test",
                    amount: -50.00,
                    currency: "EUR"
                }
            ]
        };

        res.json(mockData);
    } catch (error) {
        console.error('Erreur lors de la récupération des données:', error);
        res.status(500).json({ error: 'Erreur lors de la récupération des données bancaires' });
    }
});

app.listen(port, () => {
    console.log(`Serveur démarré sur http://localhost:${port}`);
}); 