export default function handler(req, res){
    if (req.method == "GET"){
        return res.stastus(200).json("get")
    }
    if (req.method == "POST"){
        return res.stastus(200).json("post")
    }
    
}