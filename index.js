
const dns = require('node:dns').promises;
dns.setServers(['8.8.8.8', '8.8.4.4']);
const { MongoClient, ServerApiVersion, ObjectId  } = require('mongodb');

const express = require('express');
const app = express();
const cors = require('cors');

const dotenv = require('dotenv');
dotenv.config();


app.use(cors());
app.use(express.json());

const port =5000;

const uri = "mongodb+srv://wander-lust:qP7Z3hDxOlPeKLPy@cluster0.5pnfm0z.mongodb.net/?appName=Cluster0";

const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  }
});

async function run() {
  try {
    
    await client.connect();
    
    // create api to use post method to add destination data to database

const db = client.db("wanderlust");
const destinationsCollection = db.collection("destination");
const bookingCollection = db.collection("booking");
// for get destination data from database

app.get('/destination', async (req,res) => {
    const result = await destinationsCollection.find().toArray();
    res.json(result);
}   );

// for add destination data to database
app.post('/destination', async (req, res) => {
  const destination = req.body;
  console.log(destination);
  const result = await destinationsCollection.insertOne(destination);
  res.json(result);
});

// for detail page data load by id
app.get('/destination/:id', async (req, res) => {
    const {id} = req.params;
    const result = await destinationsCollection.findOne({ _id: new ObjectId(id) });
    res.json(result);
}   );
 
// for update destination data by id
app.patch('/destination/:id', async (req, res) => {
    const {id} = req.params;
    const updatedData = req.body;
    const result = await destinationsCollection.updateOne({ _id: new ObjectId(id) }, { $set: updatedData });
    res.json(result);
}   );

// for delete destination data by id
app.delete('/destination/:id', async (req, res) => {
  const {id} = req.params;
  const result = await destinationsCollection.deleteOne({ _id: new ObjectId(id) });
  res.json(result);
}   );

// for booking data add to database
app.post('/booking', async (req, res) => {
  const bookingData = req.body;
  console.log(bookingData);
  const result = await bookingCollection.insertOne(bookingData);
  res.json(result);
}   );

// for get booking data by user id
app.get('/booking/:id', async (req,res) => {
  const {userId} =req.params;
  const result = await bookingCollection.find({userId: userId}).toArray();
  res.json(result);
}   );

// for delete booking data by user id
app.delete('/booking/:bookingId', async (req, res)=>{
  const {bookingId} = req.params;
  const result = await bookingCollection.deleteOne({_id: new ObjectId(bookingId)});
  res.json(result);   
})

    await client.db("admin").command({ ping: 1 });
    console.log("Pinged your deployment. You successfully connected to MongoDB!");
  } finally {
   
    // await client.close();
  }
}
run().catch(console.dir);

app.get('/', (req, res) => {
  res.send('Hello, World this is Wander Lust Server!');
})

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});