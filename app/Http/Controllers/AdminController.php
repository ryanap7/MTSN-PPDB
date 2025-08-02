<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\User;
use Illuminate\Routing\Controller;

class AdminController extends Controller
{
    public function dashboard(Request $request)
    {
        return response()->json([
            'message' => 'Admin dashboard data',
            'stats' => [
                'total_applicants' => User::where('role', 'student')->count(),
                'pending_reviews' => 25,
                'approved' => 15,
                'rejected' => 5,
            ],
        ]);
    }

    public function getApplicants(Request $request)
    {
        $applicants = User::where('role', 'student')
            ->select('id', 'name', 'email', 'created_at')
            ->paginate(10);

        return response()->json($applicants);
    }

    public function getApplicantDetails($id)
    {
        $applicant = User::where('role', 'student')->findOrFail($id);
        
        return response()->json([
            'applicant' => $applicant,
            'biodata' => [],
            'documents' => [],
            'status' => 'pending',
        ]);
    }

    public function verifyApplicant(Request $request, $id)
    {
        $request->validate([
            'status' => 'required|in:approved,rejected',
            'notes' => 'nullable|string',
        ]);

        return response()->json(['message' => 'Applicant status updated']);
    }
}