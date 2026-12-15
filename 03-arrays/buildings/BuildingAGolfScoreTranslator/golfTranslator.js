const names = ["Hole-in-one!", "Eagle", "Birdie", "Par", "Bogey", "Double Bogey", "Go Home!"];

const golfScore = (par, strokes) => {
    /*
    if(strokes === 1){
        return names[0]
    }else if(strokes <= par - 2){
        return names[1]
    }else if(strokes <= par - 1){
        return names[2]
    }else if(strokes === par){
        return names[3]
    }else if(strokes === par + 1){
        return names[4]
    }else if(strokes === par + 2){
        return names[5]
    }else if(strokes >= par + 3){
        return names[6]
    }else{
        return `nothing` 
    }*/

    switch (true) {
        case strokes === 1:
            return names[0]
        case strokes <= par - 2:
            return names[1]
        case strokes <= par - 1:
            return names[2]
        case strokes === par:
            return names[3]
        case strokes === par + 1:
            return names[4]
        case strokes === par + 2:
            return names[5]
        case strokes >= par + 3:
            return names[6]
        default:
            break;
    }
}