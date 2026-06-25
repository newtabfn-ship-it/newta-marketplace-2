
const router = require('express').Router();
const Asset = require('../models/Asset');

router.get('/', async(req,res)=>{
  const assets = await Asset.find();
  res.json(assets);
});

router.post('/', async(req,res)=>{
  const asset = new Asset(req.body);
  await asset.save();
  res.json(asset);
});

router.put('/:id', async(req,res)=>{
  const updated = await Asset.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new:true }
  );

  res.json(updated);
});

router.delete('/:id', async(req,res)=>{
  await Asset.findByIdAndDelete(req.params.id);
  res.json({message:'Asset deleted'});
});

module.exports = router;
