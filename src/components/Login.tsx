type Props = { onLogin: () => void };

export const Login = ({ onLogin }: Props) => {
    return (
        <div className="h-screen flex items-center justify-center bg-gray-100">
            <div className="bg-white p-8 rounded shadow w-80">
                <h1 className="text-xl font-bold mb-4">税理士管理SaaS</h1>
                <button 
                 onClick={onLogin}
                 className="w-full bg-blue-600 text-white py-2 rounded">
                    ログイン
                 </button>
            </div>
        </div>
    );
};