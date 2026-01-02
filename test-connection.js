
require('dotenv').config({ path: '.env.production' });
const { MongoClient } = require('mongodb');

async function test() {
  console.log('Testing connection to:', 
    process.env.MONGODB_URI.replace(/:[^:]*@/, ':****@'));
  
  const client = new MongoClient(process.env.MONGODB_URI);
  
  try {
    await client.connect();
    console.log('✅ Connected to MongoDB Atlas!');
    
    const db = client.db('knowledgedottcom');
    const collections = await db.listCollections().toArray();
    console.log(`Collections: ${collections.length}`);
    
  } catch (error) {
    console.error('❌ Error:', error.message);
  } finally {
    await client.close();
  }
}

test();
