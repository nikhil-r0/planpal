

function Dashboard(){
    return(
        <div>
            <h1>Dashboard</h1>
            <form action="" className="bg-white shadow-md rounded px-8 pt-6 pb-8 mb-4 flex flex-col gap-4">
                <div className="col-span-full">
                    <label htmlFor="task-input" className="block text-sm/6 font-medium text-gray-900">Task</label>
                    <div className="mt-2">
                        <textarea id="task-input" name="task"  className="block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm/6"></textarea>
                    </div>
                    <p className="mt-3 text-sm/6 text-gray-600">Explain the task.</p>
                    </div>
                            <div className="col-span-full">
                    <label htmlFor="cover-photo" className="block text-sm/6 font-medium text-gray-900">Files</label>
                    <div className="mt-2 flex justify-center rounded-lg border border-dashed border-gray-900/25 px-6 py-10">
                        <div className="text-center">
                        <div className="mt-4 flex text-sm/6 text-gray-600">
                            <label htmlFor="file-upload" className="relative cursor-pointer rounded-md bg-transparent font-semibold text-indigo-600 focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-indigo-600 hover:text-indigo-500">
                            <span>Upload a file</span>
                            <input id="file-upload" type="file" name="file-upload" className="sr-only" />
                            </label>
                            <p className="pl-1">or drag and drop</p>
                        </div>
                        </div>
                    </div>
                </div>
                <button
                    type="submit"
                    className="rounded-md bg-indigo-600 px-3 py-2 text-sm font-semibold text-white shadow-xs hover:bg-indigo-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
                    >
                    Submit
                </button>
            </form>
        </div>
    );
}

export default Dashboard;