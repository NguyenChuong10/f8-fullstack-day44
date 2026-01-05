import DataFetcher from "../../components/DataFetcher";

function RenderPropsDemo() {
  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-3xl mx-auto bg-white rounded-xl shadow-md p-6 space-y-8">
        <h1 className="text-3xl font-bold text-gray-800 text-center">
          Render Props Demo
        </h1>

        {/* POSTS LIST */}
        <section>
          <h2 className="text-xl font-semibold text-gray-700 mb-4">Posts</h2>

          <DataFetcher url="https://jsonplaceholder.typicode.com/posts?_limit=5">
            {({ data, loading, error }) => {
              if (loading)
                return (
                  <p className="text-gray-500 italic">Loading...</p>
                );

              if (error)
                return (
                  <p className="text-red-500 font-medium">
                    Error: {error}
                  </p>
                );

              return (
                <ul className="space-y-2">
                  {data.map((post) => (
                    <li
                      key={post.id}
                      className="p-3 bg-gray-50 border rounded-lg hover:bg-gray-100 transition"
                    >
                      {post.title}
                    </li>
                  ))}
                </ul>
              );
            }}
          </DataFetcher>
        </section>

        <hr className="border-gray-200" />

        {/* USERS LIST */}
        <section>
          <h2 className="text-xl font-semibold text-gray-700 mb-4">Users</h2>

          <DataFetcher url="https://jsonplaceholder.typicode.com/users?_limit=3">
            {({ data, loading, error }) => {
              if (loading)
                return (
                  <p className="text-gray-500 italic">Loading...</p>
                );

              if (error)
                return (
                  <p className="text-red-500 font-medium">
                    Error: {error}
                  </p>
                );

              return (
                <ul className="space-y-3">
                  {data.map((user) => (
                    <li
                      key={user.id}
                      className="p-4 bg-gray-50 border rounded-lg"
                    >
                      <p className="font-semibold text-gray-800">
                        {user.name}
                      </p>
                      <p className="text-sm text-gray-600">
                        {user.email}
                      </p>
                    </li>
                  ))}
                </ul>
              );
            }}
          </DataFetcher>
        </section>
      </div>
    </div>
  );
}

export default RenderPropsDemo;
