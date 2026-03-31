const questions = [
    {id: 1,
     question:"1. What does HTML stand for?",
     options:[
        "HyperText Markdown Language",
        "HyperText Makeup Language",
        "HyperText Markup Language",
        "HyperTool Markup Language"
     ],
     answer: "HyperText Markup Language"
    },
    {
      id: 2,
     question:"2. Which tag is used to create a line break?",
     options:[
        "<break>",
        "<lb>",
        "<br>",
        "<hr>"
     ],
     answer:  "<br>"
    },
    {
    id: 3,
     question:"3. Which attribute is used to provide alternate question for an image?",
     options:[    
        "title",
        "src",
        "alt",
        "href"

     ],
     answer: "alt" 
    },
    { 
     id: 4,
     question:"4. Which of these is a semantic HTML element?",
     options:[
        "<div>",
       "<span>",
       "<article>",
       "<b>"
     ],
     answer: "<article>" },
    {
     id: 5,
     question:"5. Which tag is used for an unordered list?",
     options:[
        "<ol>",
       "<list>",
       "<ul>",
       "<li>"
     ],
     answer: "<ul>" 
    },
    {
     id: 6,
     question:"6. How do you create a hyperlink in HTML?",
     options:[
        "<link href='url'>",
        "<a href='url'>Link</a>",
        "<hyperlink>url</hyperlink>",
        "<url>Link</url>"
     ],
     answer:   "<a href='url'>Link</a>"
    },
    {
     id: 7,
     question:"7. Which element is used to define the title of a document?",
     options:[
      "<h1>",
      "<header>",
      "<title>",
      "<head>"
     ],
     answer:  "<title>"
    },
    {
     id: 8,
     question:"8. Which tag is used for a table row?",
     options:[
         "<td>",
         "<table>",
         "<tr>",
         "<th>"
     ],
     answer: "<tr>" 
    },
    {
     id: 9,
     question:"9. What is the default display type of a <div> element?",
     options:[
        "inline",
        "block",
        "inline-block",
        "none"
     ],
     answer: "block"
    },
    {
     id:10,
     question:"10. Which attribute specifies the destination URL of a hyperlink?",
     options:[
        "src",
        "link",
        "href",
        "url"
     ],
     answer:  "href" 
    }
];

export default questions;