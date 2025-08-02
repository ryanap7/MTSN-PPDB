import jsPDF from "jspdf";
import { Calendar, Download, FileText, School, User } from "lucide-react";
import React, { useState } from "react";
import toast from "react-hot-toast";
import LoadingSpinner from "../../components/common/LoadingSpinner";
import { useAuthStore } from "../../store/authStore";
import { useStudentStore } from "../../store/studentStore";

const RegistrationLetter: React.FC = () => {
  const { user } = useAuthStore();
  const { biodata, registrationStatus } = useStudentStore();
  const [isGenerating, setIsGenerating] = useState(false);

  const canDownload = biodata && registrationStatus !== "draft";

  const generatePDF = async () => {
    if (!biodata || !user) {
      toast.error("Please complete your biodata first");
      return;
    }

    setIsGenerating(true);

    try {
      // Simulate PDF generation delay
      await new Promise((resolve) => setTimeout(resolve, 2000));

      const doc = new jsPDF();

      // Header
      doc.setFontSize(20);
      doc.setFont("helvetica", "bold");
      doc.text("SURAT PENDAFTARAN", 105, 30, { align: "center" });
      doc.text("PPDB ONLINE", 105, 45, { align: "center" });

      // Line separator
      doc.setLineWidth(0.5);
      doc.line(20, 55, 190, 55);

      // Content
      doc.setFontSize(12);
      doc.setFont("helvetica", "normal");

      let yPos = 70;

      doc.text("Yang bertanda tangan di bawah ini:", 20, yPos);
      yPos += 15;

      doc.text(`Nama Lengkap: ${biodata.fullName}`, 30, yPos);
      yPos += 10;
      doc.text(
        `Tempat, Tanggal Lahir: ${biodata.birthPlace}, ${new Date(
          biodata.birthDate
        ).toLocaleDateString("id-ID")}`,
        30,
        yPos
      );
      yPos += 10;
      doc.text(
        `Jenis Kelamin: ${
          biodata.gender === "male" ? "Laki-laki" : "Perempuan"
        }`,
        30,
        yPos
      );
      yPos += 10;
      doc.text(`Agama: ${biodata.religion}`, 30, yPos);
      yPos += 10;
      doc.text(`Alamat: ${biodata.address}`, 30, yPos);
      yPos += 10;
      doc.text(`Nomor HP: ${biodata.phone}`, 30, yPos);
      yPos += 10;
      doc.text(`Email: ${biodata.email}`, 30, yPos);
      yPos += 15;

      doc.text(`Asal Sekolah: ${biodata.previousSchool}`, 30, yPos);
      yPos += 10;
      doc.text(`Jenjang yang Diinginkan: ${biodata.desiredLevel}`, 30, yPos);
      if (biodata.desiredMajor) {
        yPos += 10;
        doc.text(`Jurusan: ${biodata.desiredMajor}`, 30, yPos);
      }
      yPos += 20;

      doc.text(
        "Dengan ini menyatakan mendaftar sebagai calon siswa baru",
        20,
        yPos
      );
      yPos += 10;
      doc.text(
        "pada lembaga pendidikan ini untuk tahun ajaran 2024/2025.",
        20,
        yPos
      );
      yPos += 20;

      doc.text(
        "Demikian surat pernyataan ini dibuat dengan sebenarnya",
        20,
        yPos
      );
      yPos += 10;
      doc.text("untuk dapat digunakan sebagaimana mestinya.", 20, yPos);
      yPos += 30;

      // Date and signature
      const today = new Date().toLocaleDateString("id-ID");
      doc.text(`Jakarta, ${today}`, 130, yPos);
      yPos += 10;
      doc.text("Yang membuat pernyataan,", 130, yPos);
      yPos += 30;
      doc.text(biodata.fullName, 130, yPos);

      // Footer
      doc.setFontSize(10);
      doc.text(`Generated on: ${new Date().toLocaleString("id-ID")}`, 20, 280);
      doc.text(`Registration ID: ${user.id}`, 20, 290);

      // Save the PDF
      doc.save(
        `Surat_Pendaftaran_${biodata.fullName.replace(/\s+/g, "_")}.pdf`
      );

      toast.success("Registration letter downloaded successfully!");
    } catch (error) {
      toast.error("Failed to generate PDF. Please try again.");
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">
          Registration Letter
        </h1>
        <p className="text-gray-600">
          Download your official registration letter for submission
        </p>
      </div>

      {/* Status Check */}
      {!canDownload && (
        <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
          <div className="flex items-center">
            <div className="w-8 h-8 bg-amber-100 rounded-full flex items-center justify-center mr-3">
              <FileText className="w-5 h-5 text-amber-600" />
            </div>
            <div>
              <h3 className="text-sm font-medium text-amber-900">
                Complete Your Application
              </h3>
              <p className="text-sm text-amber-700">
                Please complete your biodata and submit your application before
                downloading the registration letter.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Document Preview */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <div className="flex items-center mb-6">
          <FileText className="w-6 h-6 text-blue-600 mr-3" />
          <h2 className="text-lg font-semibold text-gray-900">
            Registration Letter Preview
          </h2>
        </div>

        <div className="border border-gray-200 rounded-lg p-6 bg-gray-50">
          <div className="text-center mb-6">
            <h3 className="text-xl font-bold text-gray-900">
              SURAT PENDAFTARAN
            </h3>
            <p className="text-lg font-semibold text-gray-800">PPDB ONLINE</p>
            <hr className="my-4 border-gray-300" />
          </div>

          <div className="space-y-4 text-sm text-gray-700">
            <p>Yang bertanda tangan di bawah ini:</p>

            <div className="ml-6 space-y-2">
              <div className="flex">
                <span className="w-32 inline-block">Nama Lengkap</span>
                <span className="mr-2">:</span>
                <span className="font-medium">
                  {biodata?.fullName ||
                    "[Nama akan muncul setelah biodata diisi]"}
                </span>
              </div>
              <div className="flex">
                <span className="w-32 inline-block">TTL</span>
                <span className="mr-2">:</span>
                <span className="font-medium">
                  {biodata?.birthPlace && biodata?.birthDate
                    ? `${biodata.birthPlace}, ${new Date(
                        biodata.birthDate
                      ).toLocaleDateString("id-ID")}`
                    : "[Tempat, tanggal lahir]"}
                </span>
              </div>
              <div className="flex">
                <span className="w-32 inline-block">Jenis Kelamin</span>
                <span className="mr-2">:</span>
                <span className="font-medium">
                  {biodata?.gender
                    ? biodata.gender === "male"
                      ? "Laki-laki"
                      : "Perempuan"
                    : "[Jenis kelamin]"}
                </span>
              </div>
              <div className="flex">
                <span className="w-32 inline-block">Agama</span>
                <span className="mr-2">:</span>
                <span className="font-medium">
                  {biodata?.religion || "[Agama]"}
                </span>
              </div>
              <div className="flex">
                <span className="w-32 inline-block">Alamat</span>
                <span className="mr-2">:</span>
                <span className="font-medium">
                  {biodata?.address || "[Alamat lengkap]"}
                </span>
              </div>
              <div className="flex">
                <span className="w-32 inline-block">Nomor HP</span>
                <span className="mr-2">:</span>
                <span className="font-medium">
                  {biodata?.phone || "[Nomor HP]"}
                </span>
              </div>
              <div className="flex">
                <span className="w-32 inline-block">Email</span>
                <span className="mr-2">:</span>
                <span className="font-medium">
                  {biodata?.email || "[Email]"}
                </span>
              </div>
            </div>

            <p className="mt-6">
              Dengan ini menyatakan mendaftar sebagai calon siswa baru pada
              lembaga pendidikan ini untuk tahun ajaran 2024/2025.
            </p>

            <p className="mt-4">
              Demikian surat pernyataan ini dibuat dengan sebenarnya untuk dapat
              digunakan sebagaimana mestinya.
            </p>

            <div className="flex justify-end mt-8">
              <div className="text-right">
                <p>Jakarta, {new Date().toLocaleDateString("id-ID")}</p>
                <p className="mt-2">Yang membuat pernyataan,</p>
                <div className="mt-8">
                  <p className="font-medium">
                    {biodata?.fullName || "[Nama Pendaftar]"}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Application Summary */}
      {biodata && (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            Application Summary
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-3">
              <div className="flex items-center">
                <User className="w-5 h-5 text-blue-600 mr-3" />
                <div>
                  <p className="text-sm font-medium text-gray-900">
                    Student Name
                  </p>
                  <p className="text-sm text-gray-600">{biodata.fullName}</p>
                </div>
              </div>
              <div className="flex items-center">
                <School className="w-5 h-5 text-emerald-600 mr-3" />
                <div>
                  <p className="text-sm font-medium text-gray-900">
                    Desired Level
                  </p>
                  <p className="text-sm text-gray-600">
                    {biodata.desiredLevel}{" "}
                    {biodata.desiredMajor && `- ${biodata.desiredMajor}`}
                  </p>
                </div>
              </div>
            </div>
            <div className="space-y-3">
              <div className="flex items-center">
                <Calendar className="w-5 h-5 text-purple-600 mr-3" />
                <div>
                  <p className="text-sm font-medium text-gray-900">
                    Application Date
                  </p>
                  <p className="text-sm text-gray-600">
                    {new Date().toLocaleDateString("id-ID")}
                  </p>
                </div>
              </div>
              <div className="flex items-center">
                <FileText className="w-5 h-5 text-orange-600 mr-3" />
                <div>
                  <p className="text-sm font-medium text-gray-900">Status</p>
                  <p
                    className={`text-sm font-medium ${
                      registrationStatus === "accepted"
                        ? "text-emerald-600"
                        : registrationStatus === "rejected"
                        ? "text-red-600"
                        : registrationStatus === "reviewing"
                        ? "text-yellow-600"
                        : registrationStatus === "submitted"
                        ? "text-blue-600"
                        : "text-gray-600"
                    }`}
                  >
                    {registrationStatus === "accepted"
                      ? "Accepted"
                      : registrationStatus === "rejected"
                      ? "Rejected"
                      : registrationStatus === "reviewing"
                      ? "Under Review"
                      : registrationStatus === "submitted"
                      ? "Submitted"
                      : "Draft"}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Download Button */}
      <div className="flex justify-center">
        <button
          onClick={generatePDF}
          disabled={!canDownload || isGenerating}
          className={`
            inline-flex items-center px-6 py-3 border border-transparent rounded-md shadow-sm 
            text-base font-medium text-white transition-colors
            ${
              canDownload
                ? "bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                : "bg-gray-400 cursor-not-allowed"
            }
          `}
        >
          {isGenerating ? (
            <LoadingSpinner size="sm" className="text-white mr-2" />
          ) : (
            <Download className="w-5 h-5 mr-2" />
          )}
          {isGenerating ? "Generating PDF..." : "Download Registration Letter"}
        </button>
      </div>

      {canDownload && (
        <p className="text-center text-sm text-gray-600">
          Your registration letter will be downloaded as a PDF file
        </p>
      )}
    </div>
  );
};

export default RegistrationLetter;
