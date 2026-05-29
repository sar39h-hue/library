let searchInput = document.querySelector("input");

let books = document.querySelectorAll(".book-card");

searchInput.addEventListener("keyup", function () {

    let searchValue = searchInput.value.toLowerCase();

    books.forEach(function(book) {

        let bookTitle = book.querySelector("h3").textContent.toLowerCase();

        if (bookTitle.includes(searchValue)) {

            book.style.display = "inline-block";

        } 
        
        else {

            book.style.display = "none";

        }

    });

});