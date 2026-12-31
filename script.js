alert("JavaScript is running!");
let searchBTN=document.getElementById("searchBtn")
searchBTN.addEventListener("click", getMusic)
let searchInput=document.getElementById("searchInput")
let results=document.getElementById("results")
searchInput.addEventListener("keydown", function(event){
    if (event.key == "Enter") {
        getMusic()
    }
})
document.getElementById("leftBtn").addEventListener("click", function() {
    results.scrollBy({
        left: -250,
        behavior: "smooth"
    })
})

document.getElementById("rightBtn").addEventListener("click", function() {
    results.scrollBy({
        left: 250,
        behavior: "smooth"
    })
})
async function getMusic(){
    let input=document.getElementById("searchInput")
    let inputValue=input.value 
    results.innerHTML="<p> Searching for them! </p>"
try {
    let response=await fetch(`https://itunes.apple.com/search?term=${encodeURIComponent(inputValue)}&entity=song`)
    let data=await response.json();
    if (data.results.length === 0){
        results.innerHTML="<p> No songs were found </p>"
        return 
    }
    results.innerHTML=""
    data.results.forEach(function(song) {
        let highQualityArt = song.artworkUrl100.replace("100x100", "600x600")
        results.innerHTML+=
        `<div class="musiccard">
        <img src="${highQualityArt}">
        <h2>${song.trackName}</h2>
        <p>${song.artistName}</p>
       <audio controls preload="none" src="${song.previewUrl}">
</audio>
        </div> `;
    });
}catch (error) {
    results.innerHTML="<p> Something went wrong. Please try again. </p>"
}}
    
    
