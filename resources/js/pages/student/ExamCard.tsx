import jsPDF from "jspdf";
import {
  Calendar,
  Clock,
  CreditCard,
  Download,
  MapPin,
  School,
  User,
} from "lucide-react";
import { QRCodeSVG } from "qrcode.react";
import React, { useState } from "react";
import toast from "react-hot-toast";
import LoadingSpinner from "../../components/common/LoadingSpinner";
import { useAuthStore } from "../../store/authStore";
import { useStudentStore } from "../../store/studentStore";

const ExamCard: React.FC = () => {
  const { user } = useAuthStore();
  const { biodata, registrationStatus } = useStudentStore();
  const [isGenerating, setIsGenerating] = useState(false);

  const canDownload = registrationStatus === "accepted" && biodata;

  // Mock exam details
  const examDetails = {
    date: "2024-07-15",
    time: "08:00 - 11:00 WIB",
    venue: "Aula Utama Madrasah",
    address: "Jl. Pendidikan No. 123, Jakarta Selatan",
    examNumber: `EX${Date.now().toString().slice(-6)}`,
    room: "Room A-1",
    seat: "Seat 15",
  };

  const qrData = JSON.stringify({
    id: user?.id,
    name: biodata?.fullName,
    examNumber: examDetails.examNumber,
    date: examDetails.date,
    level: biodata?.desiredLevel,
  });

  const generateExamCard = async () => {
    if (!canDownload || !biodata || !user) {
      toast.error(
        "Cannot generate exam card. Please ensure your application is accepted."
      );
      return;
    }

    setIsGenerating(true);

    try {
      // Simulate generation delay
      await new Promise((resolve) => setTimeout(resolve, 2000));

      const doc = new jsPDF();

      // Header
      doc.setFontSize(18);
      doc.setFont("helvetica", "bold");
      doc.text("KARTU UJIAN MASUK", 105, 25, { align: "center" });
      doc.text("PPDB ONLINE 2024/2025", 105, 35, { align: "center" });

      // Border
      doc.setLineWidth(1);
      doc.rect(15, 15, 180, 125);

      // Student Photo placeholder
      doc.setFillColor(240, 240, 240);
      doc.rect(20, 50, 35, 40, "F");
      doc.setFontSize(8);
      doc.text("FOTO", 37.5, 72, { align: "center" });
      doc.text("3x4", 37.5, 78, { align: "center" });

      // Student Information
      doc.setFontSize(12);
      doc.setFont("helvetica", "normal");

      let yPos = 55;
      doc.text("No. Ujian:", 65, yPos);
      doc.setFont("helvetica", "bold");
      doc.text(examDetails.examNumber, 100, yPos);

      yPos += 8;
      doc.setFont("helvetica", "normal");
      doc.text("Nama:", 65, yPos);
      doc.setFont("helvetica", "bold");
      doc.text(biodata.fullName, 100, yPos);

      yPos += 8;
      doc.setFont("helvetica", "normal");
      doc.text("Jenjang:", 65, yPos);
      doc.setFont("helvetica", "bold");
      doc.text(biodata.desiredLevel, 100, yPos);

      if (biodata.desiredMajor) {
        yPos += 8;
        doc.setFont("helvetica", "normal");
        doc.text("Jurusan:", 65, yPos);
        doc.setFont("helvetica", "bold");
        doc.text(biodata.desiredMajor, 100, yPos);
      }

      yPos += 8;
      doc.setFont("helvetica", "normal");
      doc.text("TTL:", 65, yPos);
      doc.setFont("helvetica", "bold");
      doc.text(
        `${biodata.birthPlace}, ${new Date(
          biodata.birthDate
        ).toLocaleDateString("id-ID")}`,
        100,
        yPos
      );

      // QR Code placeholder (text representation)
      doc.setFillColor(240, 240, 240);
      doc.rect(140, 50, 35, 35, "F");
      doc.setFontSize(8);
      doc.text("QR CODE", 157.5, 70, { align: "center" });

      // Exam Details
      yPos = 105;
      doc.setFontSize(11);
      doc.setFont("helvetica", "bold");
      doc.text("JADWAL UJIAN:", 20, yPos);

      yPos += 8;
      doc.setFont("helvetica", "normal");
      doc.text(
        `Tanggal: ${new Date(examDetails.date).toLocaleDateString("id-ID")}`,
        20,
        yPos
      );
      doc.text(`Waktu: ${examDetails.time}`, 110, yPos);

      yPos += 6;
      doc.text(`Tempat: ${examDetails.venue}`, 20, yPos);

      yPos += 6;
      doc.text(`Ruang: ${examDetails.room}`, 20, yPos);
      doc.text(`Kur si: ${examDetails.seat}`, 110, yPos);

      // Instructions
      yPos = 155;
      doc.setFontSize(10);
      doc.setFont("helvetica", "bold");
      doc.text("PETUNJUK:", 20, yPos);

      yPos += 6;
      doc.setFont("helvetica", "normal");
      doc.text("1. Harap datang 30 menit sebelum ujian dimulai", 25, yPos);
      yPos += 5;
      doc.text("2. Bawa kartu ujian ini dan kartu identitas", 25, yPos);
      yPos += 5;
      doc.text("3. Dilarang membawa alat komunikasi elektronik", 25, yPos);
      yPos += 5;
      doc.text("4. Gunakan pakaian yang sopan dan rapi", 25, yPos);

      // Footer
      yPos = 185;
      doc.setFontSize(8);
      doc.text(`Dicetak pada: ${new Date().toLocaleString("id-ID")}`, 20, yPos);
      doc.text("Panitia PPDB", 150, yPos);

      // Save PDF
      doc.save(`Kartu_Ujian_${biodata.fullName.replace(/\s+/g, "_")}.pdf`);

      toast.success("Exam card downloaded successfully!");
    } catch (error) {
      toast.error("Failed to generate exam card. Please try again.");
    } finally {
      setIsGenerating(false);
    }
  };

  if (!canDownload) {
    return (
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Exam Card</h1>
          <p className="text-gray-600">
            Download your exam card after your application is accepted
          </p>
        </div>

        <div className="bg-amber-50 border border-amber-200 rounded-lg p-6">
          <div className="flex items-center">
            <div className="w-12 h-12 bg-amber-100 rounded-full flex items-center justify-center mr-4">
              <CreditCard className="w-6 h-6 text-amber-600" />
            </div>
            <div>
              <h3 className="text-lg font-medium text-amber-900">
                Exam Card Not Available
              </h3>
              <p className="text-amber-700">
                Your exam card will be available once your application is
                accepted. Please check your application status.
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Exam Card</h1>
        <p className="text-gray-600">
          Download and print your exam card for the entrance examination
        </p>
      </div>

      {/* Exam Card Preview */}
      <div className="bg-white rounded-lg shadow-lg border-2 border-gray-200 p-8 max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8 border-b-2 border-gray-300 pb-4">
          <h2 className="text-2xl font-bold text-gray-900">
            KARTU UJIAN MASUK
          </h2>
          <p className="text-lg font-semibold text-gray-700">
            PPDB ONLINE 2024/2025
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Student Photo */}
          <div className="flex justify-center">
            <div className="w-32 h-40 bg-gray-100 border-2 border-gray-300 rounded-lg flex items-center justify-center">
              <div className="text-center text-gray-500">
                <User className="w-12 h-12 mx-auto mb-2" />
                <p className="text-sm">FOTO</p>
                <p className="text-xs">3x4</p>
              </div>
            </div>
          </div>

          {/* Student Information */}
          <div className="space-y-4">
            <div>
              <label className="text-sm font-medium text-gray-600">
                No. Ujian
              </label>
              <p className="text-lg font-bold text-gray-900">
                {examDetails.examNumber}
              </p>
            </div>
            <div>
              <label className="text-sm font-medium text-gray-600">
                Nama Lengkap
              </label>
              <p className="text-lg font-bold text-gray-900">
                {biodata?.fullName}
              </p>
            </div>
            <div>
              <label className="text-sm font-medium text-gray-600">
                Jenjang
              </label>
              <p className="text-lg font-bold text-gray-900">
                {biodata?.desiredLevel}
              </p>
            </div>
            {biodata?.desiredMajor && (
              <div>
                <label className="text-sm font-medium text-gray-600">
                  Jurusan
                </label>
                <p className="text-lg font-bold text-gray-900">
                  {biodata.desiredMajor}
                </p>
              </div>
            )}
            <div>
              <label className="text-sm font-medium text-gray-600">
                Tempat, Tanggal Lahir
              </label>
              <p className="text-lg font-bold text-gray-900">
                {biodata?.birthPlace},{" "}
                {biodata?.birthDate &&
                  new Date(biodata.birthDate).toLocaleDateString("id-ID")}
              </p>
            </div>
          </div>

          {/* QR Code */}
          <div className="flex justify-center">
            <div className="text-center">
              <QRCodeSVG
                value={qrData}
                size={120}
                level="M"
                includeMargin={true}
                className="border border-gray-300 rounded"
              />
              <p className="text-xs text-gray-500 mt-2">QR Code</p>
            </div>
          </div>
        </div>

        {/* Exam Schedule */}
        <div className="mt-8 pt-6 border-t-2 border-gray-300">
          <h3 className="text-lg font-bold text-gray-900 mb-4">JADWAL UJIAN</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-3">
              <div className="flex items-center">
                <Calendar className="w-5 h-5 text-blue-600 mr-3" />
                <div>
                  <p className="text-sm font-medium text-gray-600">Tanggal</p>
                  <p className="font-semibold text-gray-900">
                    {new Date(examDetails.date).toLocaleDateString("id-ID", {
                      weekday: "long",
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })}
                  </p>
                </div>
              </div>
              <div className="flex items-center">
                <Clock className="w-5 h-5 text-emerald-600 mr-3" />
                <div>
                  <p className="text-sm font-medium text-gray-600">Waktu</p>
                  <p className="font-semibold text-gray-900">
                    {examDetails.time}
                  </p>
                </div>
              </div>
            </div>
            <div className="space-y-3">
              <div className="flex items-center">
                <MapPin className="w-5 h-5 text-purple-600 mr-3" />
                <div>
                  <p className="text-sm font-medium text-gray-600">Tempat</p>
                  <p className="font-semibold text-gray-900">
                    {examDetails.venue}
                  </p>
                  <p className="text-sm text-gray-600">{examDetails.address}</p>
                </div>
              </div>
              <div className="flex items-center">
                <School className="w-5 h-5 text-orange-600 mr-3" />
                <div>
                  <p className="text-sm font-medium text-gray-600">
                    Ruang & Kursi
                  </p>
                  <p className="font-semibold text-gray-900">
                    {examDetails.room} - {examDetails.seat}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Instructions */}
        <div className="mt-8 pt-6 border-t border-gray-200">
          <h4 className="font-bold text-gray-900 mb-3">PETUNJUK UJIAN:</h4>
          <ul className="text-sm text-gray-700 space-y-2">
            <li>• Harap datang 30 menit sebelum ujian dimulai</li>
            <li>
              • Bawa kartu ujian ini dan kartu identitas (KTP/KK/Kartu Pelajar)
            </li>
            <li>
              • Dilarang membawa alat komunikasi elektronik (HP, smartwatch,
              dll)
            </li>
            <li>• Gunakan pakaian yang sopan dan rapi</li>
            <li>• Bawa alat tulis (pensil 2B, penghapus, penggaris)</li>
            <li>
              • Tiba tepat waktu, peserta yang terlambat tidak diperkenankan
              mengikuti ujian
            </li>
          </ul>
        </div>

        {/* Footer */}
        <div className="mt-8 pt-4 border-t border-gray-200 flex justify-between text-sm text-gray-500">
          <p>Dicetak pada: {new Date().toLocaleString("id-ID")}</p>
          <p>Panitia PPDB</p>
        </div>
      </div>

      {/* Download Button */}
      <div className="flex justify-center">
        <button
          onClick={generateExamCard}
          disabled={isGenerating}
          className="
            inline-flex items-center px-6 py-3 border border-transparent rounded-md shadow-sm 
            text-base font-medium text-white bg-blue-600 hover:bg-blue-700 
            focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500
            disabled:opacity-50 disabled:cursor-not-allowed
            transition-colors
          "
        >
          {isGenerating ? (
            <LoadingSpinner size="sm" className="text-white mr-2" />
          ) : (
            <Download className="w-5 h-5 mr-2" />
          )}
          {isGenerating ? "Generating..." : "Download Exam Card"}
        </button>
      </div>

      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <h4 className="text-sm font-medium text-blue-900 mb-2">
          Important Notes:
        </h4>
        <ul className="text-sm text-blue-800 space-y-1">
          <li>• Print this exam card on A4 paper</li>
          <li>• Bring both printed and digital copy on exam day</li>
          <li>
            • Contact us if you have any questions about the exam schedule
          </li>
          <li>• Check your email for any updates or changes</li>
        </ul>
      </div>
    </div>
  );
};

export default ExamCard;
