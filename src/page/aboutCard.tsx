type AboutCardProps = {
    title: string;
    children: React.ReactNode;
};

export default function AboutCard({ title, children }: AboutCardProps) {
    return (
        <div className="max-w-md rounded-2xl bg-white p-6 shadow my-2">
            <h2 className="mb-4 text-3xl font-bold text-gray-800">{title}</h2>
            <div className="text-gray-700 text-xl">{children}</div>
        </div>
    );
}
