let books = [
            { judul: "Arkadia", penulis: "Keanega and Team", genre: "Fantasy", stok: 15 },
            { judul: "Bumi Manusia", penulis: "Pramoedya Ananta Toer", genre: "Sejarah", stok: 5 },
            { judul: "Negeri 5 Menara", penulis: "Ahmad Fuadi", genre: "Fiksi", stok: 7 },
            { judul: "Dilan 1990", penulis: "Pidi Baiq", genre: "Romansa", stok: 12 },
            { judul: "Cantik Itu Luka", penulis: "Eka Kurniawan", genre: "Fiksi", stok: 8 },
        ];

        let editIndex = -1;

        const table = document.getElementById("bookTable");
        const form = document.getElementById("bookForm");
        const submitBtn = document.getElementById("submitBtn");
        const formTitle = document.getElementById("formTitle");
        const totalBooksEl = document.getElementById("totalBooks");
        const totalStockEl = document.getElementById("totalStock");
        const totalAuthorsEl = document.getElementById("totalAuthors");

        function updateStats() {
            totalBooksEl.textContent = books.length;

            const totalStock = books.reduce((sum, book) => sum + book.stok, 0);
            totalStockEl.textContent = totalStock;

            const uniqueAuthors = new Set(books.map(book => book.penulis));
            totalAuthorsEl.textContent = uniqueAuthors.size;
        }

        function renderBooks() {
            table.innerHTML = "";

            if (books.length === 0) {
                table.innerHTML = `<tr><td colspan="6" class="empty-row">No books available. Add some books to get started.</td></tr>`;
                updateStats();
                return;
            }

            books.forEach((buku, i) => {
                table.innerHTML += `
                    <tr>
                    <td>${i + 1}</td>
                    <td>${buku.judul}</td>
                    <td>${buku.penulis}</td>
                    <td>${buku.genre}</td>
                    <td>${buku.stok}</td>
                    <td>
                        <button class="action-btn edit-btn" onclick="updateBook(${i})"><i class="fas fa-edit"></i> Edit</button>
                        <button class="action-btn delete-btn" onclick="deleteBook(${i})"><i class="fas fa-trash"></i> Delete</button>
                    </td>
                </tr>
                `;
            });

            updateStats();
        }

        form.addEventListener("submit", function (e) {
            e.preventDefault();

            const judul = document.getElementById("judul").value;
            const penulis = document.getElementById("penulis").value;
            const genre = document.getElementById("genre").value;
            const stok = parseInt(document.getElementById("stok").value);

            if (editIndex === -1) {
                books.push({ judul, penulis, genre, stok });
                alert("Buku berhasil ditambahkan!");
            } else {
                books[editIndex] = { judul, penulis, genre, stok };
                editIndex = -1;
                submitBtn.textContent = "Tambah Buku";
                formTitle.textContent = "Edit Buku";
                alert("Buku berhasil di update!");
            }

            renderBooks();
            form.reset();
        });

        function updateBook(index) {
            document.getElementById("judul").value = books[index].judul;
            document.getElementById("penulis").value = books[index].penulis;
            document.getElementById("genre").value = books[index].genre;
            document.getElementById("stok").value = books[index].stok;

            submitBtn.textContent = "Tambah Buku";
            formTitle.textContent = "Edit Buku";
            editIndex = index;

            document.querySelector('.form-section').scrollIntoView({ behavior: 'smooth' });
        }

        function deleteBook(index) {
            if (confirm("Apakah kamu ingin menghapus buku ini?")) {
                books.splice(index, 1);
                alert("Buku berhasil dihapus");
                renderBooks();
            }
        }

        // Initialize the page
        renderBooks();