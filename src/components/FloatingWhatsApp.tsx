import { motion } from 'motion/react';

export default function FloatingWhatsApp() {
  const whatsappNumber = '9101244221313'; // Direct contact string from HTML
  const customMessage = encodeURIComponent('Hello Dentawell, I would like to query about a dental treatment.');

  return (
    <a
      href={`https://wa.me/${whatsappNumber}?text=${customMessage}`}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-8 right-8 z-30 bg-[#25D366] text-white p-4 rounded-full shadow-2xl hover:scale-110 transition-all duration-500 active:scale-95 group flex items-center gap-2 overflow-hidden max-w-[60px] hover:max-w-[220px]"
      aria-label="Contact Dentawell on WhatsApp"
    >
      <svg className="w-7 h-7 fill-current shrink-0" viewBox="0 0 24 24">
        <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766 0-3.18-2.587-5.771-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.299.045-.677.063-1.092-.069-.252-.08-.575-.187-.988-.365-1.739-.751-2.874-2.502-2.961-2.617-.087-.116-.708-.94-.708-1.793s.448-1.273.607-1.446c.159-.173.346-.217.462-.217s.231.001.332.005c.109.004.258-.041.404.314.159.386.541 1.32.588 1.416.048.096.079.207.014.332-.065.125-.1.203-.197.314-.097.111-.202.247-.29.332-.097.094-.198.196-.086.388.113.192.502.828 1.082 1.344.748.665 1.38.872 1.577.969.197.096.312.08.427-.052.116-.132.507-.588.643-.789.136-.201.271-.168.457-.099.187.069 1.182.557 1.384.658.202.101.337.151.385.233.048.082.048.477-.096.882zM12 1c6.075 0 11 4.925 11 11s-4.925 11-11 11S1 18.075 1 12 5.925 1 12 1z" />
      </svg>
      <span className="whitespace-nowrap font-bold font-sans text-xs pr-2 opacity-0 group-hover:opacity-100 max-w-0 group-hover:max-w-[160px] transition-all duration-500 ease-in-out">
        Chat on WhatsApp
      </span>
    </a>
  );
}
