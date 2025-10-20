var inventorData = [
    {
        inventionName : " Name of Invention:  HTML",
        inventorImg : "https://cdn.futura-sciences.com/sources/images/scientist/persov6/Berners-Lee-1000.jpg",
        inventorName : " Developed By: Tim Berners-Lee",
        year:" Year: 1989-1991",
        inventorBio : "<strong> Bio: </strong> Sir Tim Berners-Lee, born in 1955 in London, is a British computer scientist who invented the World Wide Web in 1989 while working at CERN. He created HTML, the first web browser, and key web technologies like URLs and HTTP, laying the foundation of the modern internet.",
        inventorPurpose : "<strong>Purpose: </strong> HTML was created to structure and link documents on the web, making it possible to share information globally."
    },
    {
        inventionName : " Name of Invention: CSS",
        inventorImg : "https://alchetron.com/cdn/hkon-wium-lie-b099277a-60a3-485f-819e-42b5e81faa0-resize-750.jpeg",
        inventorName : " Developed By: Hakon Wium-Lie",
        year: " Year: 1994 - 1996",
        inventorBio : " <strong>Bio:  </strong>Håkon Wium Lie, born on 20 July 1965 in Norway, is a computer scientist best known for creating Cascading Style Sheets (CSS). While working at CERN in 1994, he proposed CSS and later helped standardize CSS1 in 1996, laying the foundation for modern web development. ",
        inventorPurpose : " <strong>Purpose : </strong> To style and design web pages with colors, layouts, and fonts separately from content. ",
    },
    {
        inventionName : "Name of Invention: JavaScript",
        inventorImg: "https://cdn.thenewstack.io/media/2018/08/f914bb7d-brendan_eich_mozilla_foundation_official_photo-by-darcy-padilla.jpg",
        inventorName : " Developed By: Brendan Eich",
        year :  "Year:1995",
        inventorBio : " <strong>Bio:</strong> Brendan Eich, born in 1961, in the United States, is a computer scientist and programmer best known for creating JavaScript in 1995 while working at Netscape Communications. He developed the first version of the language in just 10 days, which later became a core technology for interactive web development ",
        inventorPurpose : "<strong>Purpose : </strong>To make web pages interactive, adding animations, forms, and dynamic content. "
    },
    {
        inventionName : "Name of Invention: Bootstrap(Css Framework)",
        inventorImg: "https://freepngdesign.com/content/uploads/images/p-2857-2-bootstrap-logo-png-transparent-logo-740796950867.png",
        inventorName: "Developed By: Mark Otto & Jacob Thornton ",
        year : "Year:2011",
        inventorBio: " <strong>Bio: </strong>Bootstrap was created by Mark Otto and Jacob Thornton while working at Twitter in 2011.They built it as an internal project to help maintain design consistency across different tools at Twitter.",
        inventorPurpose: "<strong> Purpose:</strong>The purpose of Bootstrap is to provide developers with a ready-to-use CSS framework that saves time, ensures consistent design, and makes websites responsive across all devices."
    },
    {
        inventionName : "Name of Invention: React.js(JavaScript Library)",
        inventorImg: "https://oneteamsolutions.in/blogoneteam/wp-content/uploads/2020/05/REACT-JS-KOCHI.png",
        inventorName: "Developed By: Jordan Walke ",
        year : "year: 2013",
        inventorBio: " <strong>Bio: </strong>  React.js was created by Jordan Walke, a software engineer at Facebook, in 2013. It was first used in Facebook’s News Feed and later on Instagram before being open sourced to the public.",
        inventorPurpose: "<strong> Purpose:</strong> React was developed to simplify building modern, dynamic user interfaces. It uses a component-based architecture and a virtual DOM, which improve performance, code reusability, and scalability for large applications."
    }
]    
function showData(index) {
    var invention = document.getElementById("invention")
    var inventorImg = document.getElementById("inventorImg")
    var inventorName = document.getElementById("inventorName")
    var inventoryYear = document.getElementById("inventoryYear")
    var inventorBio = document.getElementById("inventorBio")
    var inventorPurpose = document.getElementById("inventorPurpose")
    invention.textContent= inventorData[index].inventionName
    inventorImg.src= inventorData[index].inventorImg
    inventorName.textContent=inventorData[index].inventorName
    inventoryYear.textContent= inventorData[index].year
    inventorBio.innerHTML=  inventorData[index].inventorBio
    inventorPurpose.innerHTML=inventorData[index].inventorPurpose
}
var count = 0;
function nextHandler() {
if (count>= inventorData.length-1){
    count = 0 
}
else {
    count++
}
showData(count)
}
function previousHandler() {
if(count<=0) {
    count = inventorData.length-1
}
else{
    count--
}
showData(count)
}