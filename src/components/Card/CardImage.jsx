function CardImage({ id }) {
  return (
    <div className="overflow-hidden rounded-lg">
      <img
        src={`https://picsum.photos/400/250?random=${id}`}
        alt="Post"
        loading="lazy"
        className="w-full h-48 object-cover transition-transform duration-500 hover:scale-110"
      />
    </div>
  );
}

export default CardImage;
