type BlogCardProps = {
  title: string;
  description: string;
};

export default function BlogCard({ title, description }: BlogCardProps) {
  return (
    <div className="max-w-sm p-6 bg-white border border-gray-200 rounded-lg shadow hover:bg-gray-100">
      <h2 className="mb-2 text-2xl font-bold tracking-tight text-gray-900">
        {title}
      </h2>
      <p className="font-normal text-gray-700">{description}</p>
    </div>
  );
}
