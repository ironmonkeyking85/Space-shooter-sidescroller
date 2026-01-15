export class Entities
{   
    constructor
    ({
        tilesheet,
        tilesheetposition_x = 0,
        tilesheetposition_y = 0, 
        tile_width = 64, 
        tile_height = 64, 
        on_screen_position_x = 0, 
        on_screen_position_y = 0
    })

    {
        this.tiles = tilesheet;
        this.tsp_x= tilesheetposition_x;
        this.tsp_y = tilesheetposition_y;  
        this.width = tile_width;
        this.height = tile_height;
        this.x = on_screen_position_x;
        this.y = on_screen_position_y;  
    }

    draw(ctx)
    {
        ctx.drawImage
        (
            this.tilesheet, 
            this.tsp_x, 
            this.tsp_y, 
            this.width, 
            this.height, 
            this.x, 
            this.y
        );
    } 
}

