import { useEffect, useState } from "react";
import { Button, Form } from "react-bootstrap";

const AddComment = ({ asin, refreshComments }) => {
  const [comment, setComment] = useState({
    comment: "",
    rate: 1,
    elementId: asin,
  });

  useEffect(() => {
    setComment((prev) => ({
      ...prev,
      elementId: asin,
    }));
  }, [asin]);

  const handleChange = (property, value) => {
    setComment((prev) => ({
      ...prev,
      [property]: value,
    }));
  };

  const sendComment = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch("https://striveschool-api.herokuapp.com/api/comments", {
        method: "POST",
        body: JSON.stringify(comment),
        headers: {
          "Content-Type": "application/json",
          Authorization: "Bearer INSERISCI_QUI_IL_TUO_TOKEN",
        },
      });

      if (response.ok) {
        setComment({
          comment: "",
          rate: 1,
          elementId: asin,
        });
        refreshComments();
      } else {
        throw new Error("Errore nell’invio della recensione");
      }
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="my-3">
      <Form onSubmit={sendComment}>
        <Form.Group className="mb-2">
          <Form.Label>Recensione</Form.Label>
          <Form.Control type="text" placeholder="Inserisci qui il testo" value={comment.comment} onChange={(e) => handleChange("comment", e.target.value)} />
        </Form.Group>

        <Form.Group className="mb-2">
          <Form.Label>Valutazione</Form.Label>
          <Form.Select value={comment.rate} onChange={(e) => handleChange("rate", e.target.value)}>
            <option value="1">1</option>
            <option value="2">2</option>
            <option value="3">3</option>
            <option value="4">4</option>
            <option value="5">5</option>
          </Form.Select>
        </Form.Group>

        <Button variant="primary" type="submit">
          Invia
        </Button>
      </Form>
    </div>
  );
};

export default AddComment;
