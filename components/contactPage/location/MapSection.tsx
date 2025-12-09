"use client";

export function MapSection() {
  return (
    <div className="w-full lg:w-1/2 p-6 lg:p-12 flex items-center justify-center">
      <div className="w-full rounded-3xl overflow-hidden shadow-lg h-96">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3334.6065743955133!2d73.1471746!3d33.6001995!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38dfed31445bd9e9%3A0x2fb4b2d3b76ab18d!2sRemote%20Stations!5e0!3m2!1sen!2s!4v1700000000000!5m2!1sen!2s"
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen={false}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
    </div>
  );
}
