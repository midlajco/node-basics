export const validateTodo =(req,res,next) => {
    const {title} =req.body;

    if(!title){
        return res.status(400).json({
            messege:"Title is required"
        })
    }

    if(typeof title !== "string"){
        return res.status(400).json({
            messege:"Title must be a string"
        })
    }
    if(title.trim().length === 0){
        return res.status(400).json({
            messege:"Title cannot be empty"
        })
    }
    next()
}