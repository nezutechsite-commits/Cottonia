type ReviewProps = {
  author: string;
  rating: number;
  comment: string;
  date: string;
};

export default function Review({ author, rating, comment, date }: ReviewProps) {
  return (
    <div className="border-b pb-4 mb-4 border-gray-200">
      <div className="flex items-center gap-2">
        <span className="font-semibold">{author}</span>
        <span className="text-gray-500 text-sm">{date}</span>
      </div>
      <div className="flex items-center my-1">
        {[...Array(5)].map((_, i) => (
          <p
            key={i}
            className={i < rating ? "text-yellow-400 fill-yellow-400" : "text-gray-300"}>★</p>
        ))}
      </div>
      <p className="text-gray-700">{comment}</p>
    </div>
  );
}
