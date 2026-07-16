import { useDispatch } from "react-redux";
import { removePost } from "../../features/posts/postSlice";

import CardImage from "./CardImage";
import CardActions from "./CardActions";

function PostCard({ post }) {
  const dispatch = useDispatch();

  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden transition-all duration-300 hover:shadow-xl ">
      <div className="flex justify-end p-3">
        <CardActions onDelete={() => dispatch(removePost(post.id))} />
      </div>

      <div className="px-5">
        <h2 className="text-lg font-bold line-clamp-2">{post.title}</h2>

        <p className="text-gray-600 mt-3 line-clamp-3">{post.body}</p>

        <p className="text-gray-400 text-sm mt-4">Mon, 21 Dec 2020</p>
      </div>

      <div className="p-5">
        <CardImage id={post.id} />
      </div>
    </div>
  );
}

export default PostCard;
