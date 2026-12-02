const confirmEnding = (text, search) => {
    // if(text.endsWith(search)){
    //     return true
    // }
    // return false
    if(text.slice(-search.length) === search){return true}
    return false
}