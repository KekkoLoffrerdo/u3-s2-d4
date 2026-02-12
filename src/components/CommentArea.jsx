import { useEffect, useState } from "react";
import CommentList from "./CommentList";
import AddComment from "./AddComment";
import Loading from "./Loading";
import Error from "./Error";

const CommentArea = ({ asin }) => {
  const [comments, setComments] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isError, setIsError] = useState(false);

  const fetchComments = async () => {
    setIsLoading(true);
    try {
      const response = await fetch(`https://striveschool-api.herokuapp.com/api/comments/${asin}`, {
        headers: {
          Authorization:
            "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJfaWQiOiI2OTczNDFkZDg1ZTNiMTAwMTViNWVkYmEiLCJpYXQiOjE3NzAzMDA4OTksImV4cCI6MTc3MTUxMDQ5OX0.kOJ4boJJxDzwYWoMBtyvcBD376BMN0QxAdfPYLCBjWU",
        },
      });

      if (response.ok) {
        const data = await response.json();
        setComments(data);
        setIsError(false);
      } else {
        setIsError(true);
      }
    } catch (error) {
      console.error(error);
      setIsError(true);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (asin) {
      fetchComments();
    }
  }, [asin]);

  const handleDelete = (id) => {
    setComments((prev) => prev.filter((comment) => comment._id !== id));
  };

  return (
    <div className="text-center">
      {isLoading && <Loading />}
      {isError && <Error />}

      <AddComment asin={asin} refreshComments={fetchComments} />

      <CommentList commentsToShow={comments} onDelete={handleDelete} />
    </div>
  );
};
export default CommentArea;
