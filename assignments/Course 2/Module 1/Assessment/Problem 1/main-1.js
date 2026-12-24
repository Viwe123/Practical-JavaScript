// ===== YOUR TASK =====
// Define addComment(commentText): create a new <div class="comment">
// containing commentText and append it to #comments-container.
// Full details are in the problem description.
//
// TODO: Write the addComment function below.

function addComment(commentText) {
  const commentsContainer = document.querySelector('#comments-container');
  const comment = document.createElement('div');
  comment.classList.add('comment');
  comment.textContent = commentText;
  commentsContainer.append(comment);
}

