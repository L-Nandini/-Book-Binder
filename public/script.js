document.addEventListener("DOMContentLoaded", function () {
    const searchBar = document.getElementById("searchBar");
    const sortBooks = document.getElementById("sortBooks");
    const bookList = document.getElementById("bookList");
    const darkModeToggle = document.getElementById("darkModeToggle");

    // Search functionality
    searchBar.addEventListener("input", function () {
        const term = searchBar.value.toLowerCase();
        document.querySelectorAll(".book").forEach(book => {
            const title = book.querySelector("h3").innerText.toLowerCase();
            const author = book.querySelector("p").innerText.toLowerCase();
            book.style.display = (title.includes(term) || author.includes(term)) ? "block" : "none";
        });
    });


    function deleteBook(bookId) {
        fetch(`/delete-book/${bookId}`, {
            method: 'DELETE', // Specify the HTTP method as DELETE
            headers: {
                'Content-Type': 'application/json'
            }
        })
        .then(response => {
            if (response.ok) {
                // On success, reload the page to reflect changes
                window.location.href = '/';
            } else {
                alert('⚠️ Error deleting book');
            }
        })
        .catch(error => {
            console.error('❌ Error:', error);
            alert('❌ Server Error - Could not delete book');
        });
    }



    // Sorting functionality
    sortBooks.addEventListener("change", function () {
        let booksArray = Array.from(document.querySelectorAll(".book"));
        if (sortBooks.value === "title") {
            booksArray.sort((a, b) => a.querySelector("h3").innerText.localeCompare(b.querySelector("h3").innerText));
        } else if (sortBooks.value === "rating") {
            booksArray.sort((a, b) => parseInt(b.querySelector("p:nth-child(3)").innerText[2]) - parseInt(a.querySelector("p:nth-child(3)").innerText[2]));
        }
        booksArray.forEach(book => bookList.appendChild(book));
    });

    // Dark Mode Toggle
    darkModeToggle.addEventListener("click", function () {
        document.body.classList.toggle("dark-mode");
    });
});
