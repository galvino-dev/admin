const titleInput =
    document.getElementById("title");

const artistInput =
    document.getElementById("artist");

const chordInput =
    document.getElementById("chord");

const addBtn =
    document.getElementById("addBtn");

const adminSongList =
    document.getElementById("adminSongList");



let editId = null;



/* LOAD SONGS */

function loadSongs() {

    fetch("http://localhost:5010/songs")

        .then(function (response) {

            return response.json();

        })

        .then(function (songs) {

            adminSongList.innerHTML = "";



            songs.forEach(function (song) {

                const div =
                    document.createElement("div");



                div.classList.add("admin-song");



                div.innerHTML = `

                    <h3>${song.title}</h3>

                    <span>${song.artist}</span>

                    <div class="admin-actions">

                        <button
                            class="edit-btn"
                            onclick="editSong(
                                ${song.id},
                                \`${song.title}\`,
                                \`${song.artist}\`,
                                \`${song.chord}\`
                            )"
                        >
                            Edit
                        </button>

                        <button
                            class="delete-btn"
                            onclick="deleteSong(${song.id})"
                        >
                            Delete
                        </button>

                    </div>

                `;



                adminSongList.appendChild(div);

            });

        });

}



/* ADD / UPDATE */

addBtn.addEventListener("click", function () {

    const songData = {

        title:
            titleInput.value,

        artist:
            artistInput.value,

        chord:
            chordInput.value
    };



    if (editId) {

        fetch(

            `http://localhost:5010/songs/${editId}`,

            {

                method: "PUT",

                headers: {

                    "Content-Type":
                        "application/json"
                },

                body:
                    JSON.stringify(songData)

            }

        )

        .then(function (response) {

            return response.json();

        })

        .then(function () {

            resetForm();

            loadSongs();

        });

    }

    else {

        fetch(

            "http://localhost:5010/songs",

            {

                method: "POST",

                headers: {

                    "Content-Type":
                        "application/json"
                },

                body:
                    JSON.stringify(songData)

            }

        )

        .then(function (response) {

            return response.json();

        })

        .then(function () {

            resetForm();

            loadSongs();

        });

    }

});



/* EDIT */

function editSong(
    id,
    title,
    artist,
    chord
) {

    editId = id;



    titleInput.value = title;

    artistInput.value = artist;

    chordInput.value = chord;



    addBtn.innerText =
        "Update Song";

}



/* DELETE */

function deleteSong(id) {

    fetch(

        `http://localhost:5010/songs/${id}`,

        {

            method: "DELETE"
        }

    )

    .then(function (response) {

        return response.json();

    })

    .then(function () {

        loadSongs();

    });

}



/* RESET */

function resetForm() {

    editId = null;

    titleInput.value = "";

    artistInput.value = "";

    chordInput.value = "";

    addBtn.innerText =
        "Add Song";

}



/* START */

loadSongs();