import { Link, useRouteError } from "react-router-dom";

export default function ErrorPage() {
  const err = useRouteError();

  const status = err?.status || 404;
  const title =
    err?.statusText ||
    err?.message ||
    "The page you are looking for doesn’t exist.";

  return (
    <div className="page-bg min-h-[70vh] flex items-center">
      <div className="container-max py-12">
        <div className="card bg-base-100 border border-base-200 rounded-2xl p-8 md:p-10">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-8">
            <div>
              <p className="text-sm font-semibold opacity-70">Oops!</p>
              <h1 className="mt-2 text-4xl md:text-5xl font-black tracking-tight">
                {status}
              </h1>
              <p className="mt-3 text-base md:text-lg opacity-80 max-w-xl">
                {title}
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <Link to="/" className="btn btn-primary rounded-xl">
                  Go Home
                </Link>
                <Link to="/services" className="btn btn-outline rounded-xl">
                  Browse Services
                </Link>
              </div>
            </div>

            <div className="w-full md:w-[360px]">
              <div className="rounded-2xl border border-base-200 bg-base-200 p-6">
                <p className="font-semibold">Need help?</p>
                <p className="text-sm opacity-70 mt-2">
                  If you think this is a mistake, contact us and we’ll fix it.
                </p>

                <div className="mt-4 space-y-2 text-sm">
                  <div className="flex items-center justify-between">
                    <span className="opacity-70">Email</span>
                    <span className="font-semibold">
                      support@styledecor.com
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="opacity-70">Phone</span>
                    <span className="font-semibold">+880 1XXX-XXXXXX</span>
                  </div>
                </div>

                {err && (
                  <details className="mt-4">
                    <summary className="cursor-pointer text-sm font-semibold">
                      Technical details
                    </summary>
                    <pre className="mt-2 text-xs whitespace-pre-wrap opacity-70">
                      {JSON.stringify(
                        {
                          status: err?.status,
                          statusText: err?.statusText,
                          message: err?.message,
                        },
                        null,
                        2
                      )}
                    </pre>
                  </details>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
