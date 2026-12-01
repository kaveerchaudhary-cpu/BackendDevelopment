let editingId = null;

// Load all notes when the page opens
document.addEventListener("DOMContentLoaded", loadNotes);

// READ - Get and display all notes
async function loadNotes() {
    try {
        const response = await fetch("/api/notes");
        const notes = await response.json();

        const notesList = document.getElementById("notesList");
        notesList.innerHTML = "";

        if (notes.length === 0) {
            notesList.innerHTML =
                '<div class="empty-message">No notes available. Create your first note!</div>';
            return;
        }

        notes.forEach(note => {
            const noteDiv = document.createElement("div");
            noteDiv.className = "note";

            const title = document.createElement("h3");
            title.textContent = note.title;

            const content = document.createElement("p");
            content.textContent = note.content;

            const editButton = document.createElement("button");
            editButton.className = "edit-btn";
            editButton.textContent = "Edit";
            editButton.onclick = () => editNote(note.id, note.title, note.content);

            const deleteButton = document.createElement("button");
            deleteButton.className = "delete-btn";
            deleteButton.textContent = "Delete";
            deleteButton.onclick = () => deleteNote(note.id);

            noteDiv.appendChild(title);
            noteDiv.appendChild(content);
            noteDiv.appendChild(editButton);
            noteDiv.appendChild(deleteButton);

            notesList.appendChild(noteDiv);
        });

    } catch (error) {
        console.error("Error loading notes:", error);
    }
}


// CREATE or UPDATE note
async function saveNote() {
    const title = document.getElementById("title").value.trim();
    const content = document.getElementById("content").value.trim();

    if (!title || !content) {
        alert("Please enter both title and content.");
        return;
    }

    try {
        if (editingId === null) {

            // CREATE
            await fetch("/api/notes", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    title: title,
                    content: content
                })
            });

        } else {

            // UPDATE
            await fetch(`/api/notes/${editingId}`, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    title: title,
                    content: content
                })
            });
        }

        clearForm();
        await loadNotes();

    } catch (error) {
        console.error("Error saving note:", error);
    }
}


// Put existing note into the form for editing
function editNote(id, title, content) {
    editingId = id;

    document.getElementById("title").value = title;
    document.getElementById("content").value = content;

    document.getElementById("saveBtn").textContent = "Update Note";
    document.getElementById("cancelBtn").style.display = "inline-block";

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}


// DELETE note
async function deleteNote(id) {
    const confirmed = confirm("Are you sure you want to delete this note?");

    if (!confirmed) {
        return;
    }

    try {
        await fetch(`/api/notes/${id}`, {
            method: "DELETE"
        });

        await loadNotes();

    } catch (error) {
        console.error("Error deleting note:", error);
    }
}


// Cancel editing
function cancelEdit() {
    clearForm();
}


// Clear input fields
function clearForm() {
    editingId = null;

    document.getElementById("title").value = "";
    document.getElementById("content").value = "";

    document.getElementById("saveBtn").textContent = "Add Note";
    document.getElementById("cancelBtn").style.display = "none";
}