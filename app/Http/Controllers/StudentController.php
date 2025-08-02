<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Routing\Controller;

class StudentController extends Controller
{
    public function dashboard(Request $request)
    {
        return response()->json([
            'message' => 'Student dashboard data',
            'user' => $request->user(),
        ]);
    }

    public function getBiodata(Request $request)
    {
        return response()->json([
            'biodata' => $request->user()->biodata ?? [],
        ]);
    }

    public function updateBiodata(Request $request)
    {
        // Placeholder for biodata update logic
        return response()->json(['message' => 'Biodata updated successfully']);
    }

    public function uploadReport(Request $request)
    {
        // Placeholder for report upload logic
        return response()->json(['message' => 'Report uploaded successfully']);
    }

    public function getStatus(Request $request)
    {
        return response()->json([
            'status' => 'pending', // This would come from database
            'message' => 'Your application is under review',
        ]);
    }

    public function getRegistrationLetter(Request $request)
    {
        return response()->json(['message' => 'Registration letter generated']);
    }

    public function getExamCard(Request $request)
    {
        return response()->json(['message' => 'Exam card generated']);
    }
}