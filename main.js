const parent = document.getElementById('parent');
const body = document.querySelector('body')
const pera = document.querySelector("p")

parent.addEventListener('click', (e) => {
    //  console.log(e.target);
    const child = e.target;
    body.style.backgroundColor = child.id;
    child.style.color = 'white'

pera.innerText = 'English is one of the most widely spoken languages in the world, and its importance continues to grow in almost every field of life. It is considered the global language of communication, connecting people from different cultures, countries, and backgrounds. Whether it is education, business, technology, or travel, English plays a key role in helping individuals share ideas and understand one another. Many of the world’s most important books, research papers, and scientific discoveries are recorded in English, making it essential for students and professionals who want to stay updated with global knowledge. In addition, the internet, movies, music, and international media largely use English, which helps us access a broader world of information and entertainment. Knowing English also increases job opportunities, as many companies prefer employees who can communicate confidently with international clients. Beyond practical benefits, learning English helps improve creativity, critical thinking, and cultural understanding. It allows people to explore different perspectives and express themselves more clearly. In today’s modern and connected world, English is not just a subject in school; it is a powerful tool that opens doors to success, confidence, and endless possibilities.'
pera.style.color = 'white'
})

