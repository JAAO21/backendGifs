const GifFavoriteModel = require('../../models/gifFavorite.model')

const CreateGifFavorite = async (req, res) => {
    const { body, headers } = req;
    
    try {
        if (!headers.authorization) {
            console.log('No token')
            return res.status(403).json({ error: 'No credentials sent!' })
        }
        const findByCode=await GifFavoriteModel.find({code:body.code})
        console.log(findByCode)
        if(findByCode.length>0){
           
             await GifFavoriteModel.findByIdAndUpdate(findByCode[0]._id,{state:false})
            return res.status(200).json({
                message: 'Update gifs favorites for code',
                find,
                status: true
            })  
        }else{
            
            const create = new GifFavoriteModel(body);
            await create.save(); 
            return res.json({
                message: 'Create favorite Gif',
                status: true
            })
        }
       
      
    } catch (error) { return res.status(400).json }

}

const AllGifFavorite = async (req, res) => {
    const { authorization } = req.headers
    try {
        if (!authorization) {
            return res.status(403).json({ error: 'No credentials sent!' })
        }
        const find = await GifFavoriteModel.find({state:false});
        return res.status(200).json({
            message: 'Find gifs favorites',
            find,
            status: true
        })
    }catch(error){return res.status(400).json }
}

const FindByCodeGifFavorite = async (req, res) => {
    const { authorization } = req.headers
    try {
        if (!authorization) {
            return res.status(403).json({ error: 'No credentials sent!' })
        }
        const find = await GifFavoriteModel.find(req.query.id);
        return res.status(200).json({
            message: 'Find gifs favorites for code',
            find,
            status: true
        })
    }catch(error){return res.status(400).json }
}

const DeleteByCodeGifFavorite = async (req, res) => {
    const { authorization } = req.headers
    try {
        if (!authorization) {
            return res.status(403).json({ error: 'No credentials sent!' })
        }
        const find = await GifFavoriteModel.find({code:req.query.code});
        if(find[0]){
            const {_id}=find[0];
            
             await GifFavoriteModel.findByIdAndUpdate(_id,{state:true})
            return res.status(200).json({
                message: 'Update gifs favorites for code',
                find,
                status: true
            }) 
        }
        return res.status(200).json(
            {
                message:'Gifs for code not found',
                status:false
            }
            )
        
    }catch(error){return res.status(400).json }
}

module.exports = {
    CreateGifFavorite,
    AllGifFavorite,
    FindByCodeGifFavorite,
    DeleteByCodeGifFavorite
}