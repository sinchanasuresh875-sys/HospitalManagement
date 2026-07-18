const Footer = () => {
    return (
        <footer className="bg-gray-800 text-white text-center py-4 shadow-md">
            <p className="text-sm">
                &copy; {new Date().getFullYear()} Hospital Management System. All Rights Reserved.
            </p>
        </footer>
    );
};

export default Footer;