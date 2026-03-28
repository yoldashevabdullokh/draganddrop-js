function drag(ev) {
    ev.dataTransfer.setData("text", ev.target.id);
}

function allowDrop(ev) {
    ev.preventDefault();
}

function drop(ev) {
    ev.preventDefault();
    const id = ev.dataTransfer.getData("text");
    const column = ev.target.closest('.column');
    
    if (column) {
        column.querySelector('.task-list').appendChild(document.getElementById(id));
        updateCounts();
    }
}

function updateCounts() {
    document.querySelectorAll('.column').forEach(col => {
        col.querySelector('.count').textContent = col.querySelector('.task-list').children.length;
    });
}
