import { Button, ListGroup } from "react-bootstrap";

const SingleComment = ({ comment, onDelete }) => {
  const deleteComment = async () => {
    try {
      const response = await fetch(`https://striveschool-api.herokuapp.com/api/comments/${comment._id}`, {
        method: "DELETE",
        headers: {
          Authorization: "Bearer INSERISCI_QUI_IL_TUO_TOKEN",
        },
      });

      if (response.ok) {
        onDelete(comment._id);
      } else {
        throw new Error("Errore nella cancellazione della recensione");
      }
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <ListGroup.Item className="d-flex justify-content-between align-items-center">
      <span>{comment.comment}</span>
      <Button variant="danger" size="sm" onClick={deleteComment}>
        Elimina
      </Button>
    </ListGroup.Item>
  );
};

export default SingleComment;
