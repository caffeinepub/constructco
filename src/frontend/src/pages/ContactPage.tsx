import ContactForm from '@/components/contact/ContactForm';
import { Mail, Phone, MapPin, Clock } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

export default function ContactPage() {
  return (
    <div className="flex flex-col">
      {/* Page Header */}
      <section className="bg-page-header py-20">
        <div className="container">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="mb-4 text-5xl font-black leading-tight lg:text-6xl">CONTACT US</h1>
            <p className="text-lg text-muted-foreground">
              Get in touch with us for a free consultation
            </p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20">
        <div className="container">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
            {/* Contact Form */}
            <div>
              <div className="mb-6">
                <div className="mb-4 inline-block rounded-sm bg-accent/10 px-4 py-2 text-sm font-bold text-accent">
                  GET IN TOUCH
                </div>
                <h2 className="mb-4 text-4xl font-black leading-tight lg:text-5xl">
                  SEND US A MESSAGE
                </h2>
                <p className="text-muted-foreground">
                  Fill out the form below and we'll get back to you within 24 hours.
                </p>
              </div>
              <ContactForm />
            </div>

            {/* Contact Info */}
            <div className="space-y-6">
              <div className="mb-6">
                <h2 className="mb-4 text-4xl font-black leading-tight lg:text-5xl">
                  CONTACT INFORMATION
                </h2>
                <p className="text-muted-foreground">
                  Reach out to us through any of the following channels. We're here to help!
                </p>
              </div>

              <Card>
                <CardContent className="p-6">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-sm bg-accent/10">
                    <Phone className="h-6 w-6 text-accent" />
                  </div>
                  <h3 className="mb-2 text-xl font-bold">Phone</h3>
                  <p className="text-muted-foreground">
                    Main: (123) 456-7890<br />
                    Office: (123) 456-7891
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-sm bg-accent/10">
                    <Mail className="h-6 w-6 text-accent" />
                  </div>
                  <h3 className="mb-2 text-xl font-bold">Email</h3>
                  <p className="text-muted-foreground">
                    General: info@constructco.com<br />
                    Support: support@constructco.com
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-sm bg-accent/10">
                    <MapPin className="h-6 w-6 text-accent" />
                  </div>
                  <h3 className="mb-2 text-xl font-bold">Address</h3>
                  <p className="text-muted-foreground">
                    123 Construction Avenue<br />
                    Building City, BC 12345<br />
                    United States
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-sm bg-accent/10">
                    <Clock className="h-6 w-6 text-accent" />
                  </div>
                  <h3 className="mb-2 text-xl font-bold">Business Hours</h3>
                  <p className="text-muted-foreground">
                    Monday - Friday: 8:00 AM - 6:00 PM<br />
                    Saturday: 9:00 AM - 4:00 PM<br />
                    Sunday: Closed
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
