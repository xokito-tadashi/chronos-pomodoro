import { Bounce, ToastContainer } from "react-toastify";

type ToastifyContainerProps = {
    children: React.ReactNode;
};

export function ToastifyContainer({children}: ToastifyContainerProps) {
    return (
        <>
            {children}

            <ToastContainer
                position="top-center"
                autoClose={5000}
                hideProgressBar={false}
                newestOnTop={false}
                closeOnClick={true}
                rtl={false}
                pauseOnFocusLoss={false}
                draggable
                pauseOnHover
                theme="light"
                transition={Bounce}
            />
        </>
    );
}
