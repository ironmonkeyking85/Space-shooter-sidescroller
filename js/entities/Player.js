import { Entities } from "../core/Entity.js";

export class Player extends Entities{
    constructor(tilesheet)
    {   
        super
        (   
            tilesheet,
            65, 
            0, 
            64, 
            64, 
            100, 
            200
        )
    };

}
