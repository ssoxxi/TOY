import React, { useState, useEffect } from 'react';

export default function Day(req, res){
    
    const today = new Date()
    const formattedDate = `${today.getFullYear()}-${(today.getMonth() + 1).toString().padStart(2, '0')}-${today.getDate().toString().padStart(2, '0')} ${today.getHours()}:${today.getMinutes()}`;
    // 출력: 2024-05-20 15:30


    if (req.method == "GET"){
        return (
            res.status(200).json(formattedDate)
        )
    }
}