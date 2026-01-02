
const { MongoClient } = require('mongodb');

async function testAtlas() {
  // Use your actual connection string
  const uri = 'mongodb+srv://Knowledge321:Mongodb@3210@cluster0.macp18u.mongodb.net/knowledgedottcom?retryWrites=true&w=majority';
  
  console.log('Testing MongoDB Atlas connection...');
  
  const client = new MongoClient(uri);
  
  try {
    await client.connect();
    console.log('✅ SUCCESS: Connected to MongoDB Atlas!');
    
    // Check if database exists
    const db = client.db('knowledgedottcom');
    const collections = await db.listCollections().toArray();
    console.log(`📁 Collections in database: ${collections.length}`);
    
    if (collections.length > 0) {
      console.log('Collection names:', collections.map(c => c.name));
    } else {
      console.log('No collections yet. Database is empty.');
    }
    
  } catch (error) {
    console.error('❌ ERROR:', error.message);
    console.log('Make sure:');
    console.log('1. Your IP is whitelisted in Atlas Network Access');
    console.log('2. Database user credentials are correct');
    console.log('3. Internet connection is working');
  } finally {
    await client.close();
    process.exit();
  }
}

testAtlas();
