const lunches = []

const addLunchToEnd = (arr, lunch) => {
    arr.push(lunch)
    console.log(`${lunch} added to the end of the lunch menu.`)
    return arr
}

const addLunchToStart = (arr, lunch) => {
    arr.unshift(lunch)
    console.log(`${lunch} added to the start of the lunch menu.`)
    return arr
}

const removeLastLunch = (arr) => {
    if(arr.length === 0){
        console.log("No lunches to remove.")
    }else{
        let lunch =  arr.pop()
        console.log(`${lunch} removed from the end of the lunch menu.`)
        return arr
    }

}

const removeFirstLunch = (arr) => {
    if(arr.length === 0){
        console.log("No lunches to remove.")
    }else{
        let lunch = arr.shift()
        console.log(`${lunch} removed from the start of the lunch menu.`)
        return arr
    }
}

const getRandomLunch = (arr) => {
    if(arr.length === 0){
        console.log("No lunches available.")
    }else{
        let random = Math.floor(Math.random() * arr.length)
        let randomLunch = arr[random]
    
        console.log(`Randomly selected lunch: ${randomLunch}`)
        
    }
}

const showLunchMenu = (arr) => {
    if(arr.length !== 0){
       console.log(`Menu items: ${arr.join(", ")}`)
    }else{
        console.log("The menu is empty.")
    }

}