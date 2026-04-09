const express = require('express');
const app = express();
const cors = require('cors');
const port = process.env.PORT || 5000;
const { MongoClient, ServerApiVersion, ObjectId } = require('mongodb');
require('dotenv').config();

app.use(cors());
app.use(express.json());

// ===== Serverless-Optimized MongoDB Connection =====
const uri = process.env.MONGODB_URI;
let cachedClient = null;

async function connectToDatabase() {
  if (cachedClient && cachedClient.topology && cachedClient.topology.isConnected()) {
    return cachedClient;
  }

  const client = new MongoClient(uri, {
    serverApi: {
      version: ServerApiVersion.v1,
      strict: true,
      deprecationErrors: true,
    },
    connectTimeoutMS: 5000,
    socketTimeoutMS: 30000,
    maxPoolSize: 1,
    retryWrites: true,
    retryReads: true
  });

  try {
    await client.connect();
    // Test the connection
    await client.db('admin').command({ ping: 1 });
    cachedClient = client;
    return client;
  } catch (error) {
    console.error('MongoDB connection error:', error);
    cachedClient = null;
    throw error;
  }
}



// ===== Server Setup =====
app.get('/', (req, res) => {
  res.send('Business International is running');
});

module.exports = app;

if (require.main === module) {
  app.listen(port, () => {
    console.log(`Server running on port ${port}`);
  });
}