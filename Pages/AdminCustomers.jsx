import React, { useState, useEffect } from "react";
import { Customer } from "@/entities/Customer";
import { SendEmail } from "@/integrations/Core";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { 
  Users, 
  Mail, 
  Phone, 
  Calendar,
  Search,
  Download,
  Send
} from "lucide-react";
import { format } from "date-fns";

export default function AdminCustomers() {
  const [customers, setCustomers] = useState([]);
  const [filteredCustomers, setFilteredCustomers] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [sendingEmail, setSendingEmail] = useState({});

  useEffect(() => {
    loadCustomers();
  }, []);

  useEffect(() => {
    const filtered = customers.filter(customer => 
      customer.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      customer.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      customer.phone?.includes(searchTerm)
    );
    setFilteredCustomers(filtered);
  }, [customers, searchTerm]);

  const loadCustomers = async () => {
    try {
      const data = await Customer.list("-created_date");
      setCustomers(data);
      setFilteredCustomers(data);
    } catch (error) {
      console.error("Error loading customers:", error);
    }
    setIsLoading(false);
  };

  const sendDownloadLink = async (customer) => {
    setSendingEmail(prev => ({ ...prev, [customer.id]: true }));
    
    try {
      const googleDriveLink = "YOUR_GOOGLE_DRIVE_LINK_HERE"; // Replace with your actual link
      
      await SendEmail({
        to: customer.email,
        subject: "Your 8000+ Lightroom Presets - Download Link",
        body: `Hi ${customer.name},

Thank you for your purchase! 

Here's your download link for 8000+ Professional Lightroom Presets:
${googleDriveLink}

What's included:
• 8000+ Professional Lightroom Presets
• Multiple categories (Cinematic, Portrait, Landscape, etc.)
• Installation instructions
• Commercial use rights

If you have any questions or need help, feel free to reply to this email.

Best regards,
Preset Store Team`
      });

      // Update customer record
      await Customer.update(customer.id, { 
        download_sent: true,
        download_count: (customer.download_count || 0) + 1
      });
      
      // Reload customers
      loadCustomers();
      
      alert("Download link sent successfully!");
      
    } catch (error) {
      console.error("Error sending email:", error);
      alert("Failed to send email. Please try again.");
    }
    
    setSendingEmail(prev => ({ ...prev, [customer.id]: false }));
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "completed":
        return "bg-green-500/20 text-green-400 border-green-500/30";
      case "pending":
        return "bg-yellow-500/20 text-yellow-400 border-yellow-500/30";
      case "failed":
        return "bg-red-500/20 text-red-400 border-red-500/30";
      default:
        return "bg-gray-500/20 text-gray-400 border-gray-500/30";
    }
  };

  if (isLoading) {
    return (
      <div className="p-8">
        <div className="animate-pulse space-y-4">
          <div className="h-8 bg-zinc-800 rounded w-1/4"></div>
          <div className="h-12 bg-zinc-800 rounded"></div>
          <div className="space-y-4">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="h-20 bg-zinc-800 rounded-lg"></div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white mb-2">Customer Management</h1>
        <p className="text-zinc-400">Manage your customers and send download links</p>
      </div>

      {/* Search */}
      <Card className="bg-zinc-900 border-zinc-800 mb-8">
        <CardContent className="p-6">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-zinc-400 w-4 h-4" />
            <Input
              placeholder="Search customers by name, email, or phone..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 bg-zinc-800 border-zinc-700 text-white focus:border-amber-500"
            />
          </div>
        </CardContent>
      </Card>

      {/* Customers List */}
      <Card className="bg-zinc-900 border-zinc-800">
        <CardHeader>
          <CardTitle className="text-white flex items-center gap-2">
            <Users className="w-5 h-5" />
            Customers ({filteredCustomers.length})
          </CardTitle>
        </CardHeader>
        <CardContent>
          {filteredCustomers.length === 0 ? (
            <div className="text-center py-12 text-zinc-400">
              <Users className="w-12 h-12 mx-auto mb-4 opacity-50" />
              <p>{searchTerm ? "No customers found matching your search" : "No customers yet"}</p>
              <p className="text-sm mt-1">
                {searchTerm ? "Try adjusting your search terms" : "Customers will appear here once they start purchasing"}
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {filteredCustomers.map((customer) => (
                <div 
                  key={customer.id} 
                  className="flex items-center justify-between p-6 bg-zinc-800 rounded-lg hover:bg-zinc-700 transition-colors"
                >
                  <div className="flex items-center gap-4 flex-1">
                    <div className="w-12 h-12 bg-gradient-to-r from-amber-500 to-yellow-600 rounded-full flex items-center justify-center">
                      <span className="text-black font-bold">
                        {customer.name?.charAt(0)?.toUpperCase() || "U"}
                      </span>
                    </div>
                    
                    <div className="flex-1">
                      <h3 className="font-semibold text-white text-lg mb-1">{customer.name || "Unknown"}</h3>
                      <div className="grid sm:grid-cols-2 gap-2 text-sm text-zinc-400">
                        <div className="flex items-center gap-2">
                          <Mail className="w-4 h-4" />
                          {customer.email}
                        </div>
                        {customer.phone && (
                          <div className="flex items-center gap-2">
                            <Phone className="w-4 h-4" />
                            {customer.phone}
                          </div>
                        )}
                        <div className="flex items-center gap-2">
                          <Calendar className="w-4 h-4" />
                          {format(new Date(customer.created_date), "MMM d, yyyy 'at' h:mm a")}
                        </div>
                        <div className="flex items-center gap-2">
                          <Download className="w-4 h-4" />
                          Downloads: {customer.download_count || 0}
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-4">
                    <div className="text-right">
                      <Badge className={getStatusColor(customer.payment_status)}>
                        {customer.payment_status}
                      </Badge>
                      <div className="text-lg font-bold text-white mt-1">
                        ₹{customer.payment_amount || 45}
                      </div>
                      {customer.download_sent && (
                        <div className="text-xs text-green-400 mt-1">
                          ✓ Link sent
                        </div>
                      )}
                    </div>
                    
                    <Button
                      onClick={() => sendDownloadLink(customer)}
                      disabled={sendingEmail[customer.id]}
                      variant="outline"
                      className="border-amber-500 text-amber-400 hover:bg-amber-500 hover:text-black"
                    >
                      {sendingEmail[customer.id] ? (
                        <div className="flex items-center">
                          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-amber-400 mr-2"></div>
                          Sending...
                        </div>
                      ) : (
                        <>
                          <Send className="w-4 h-4 mr-2" />
                          Send Link
                        </>
                      )}
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}