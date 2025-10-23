<?php

namespace App\Http\Controllers\API;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;
use App\Models\User;
use App\Models\Role;
use Carbon\Carbon;

class AuthController extends Controller
{
    /** Register a new account */
    public function register(Request $request)
    {
$validator = Validator::make($request->all(), [
    'name'     => 'required|string|min:4',
    'email'    => 'required|email|unique:users,email',
    'password' => 'required|string|min:8',
    'role'     => 'required|string|exists:roles,name', // ✅ on valide le champ texte "role"
    'cin'      => 'required|string|max:20|unique:users,cin',
]);


        if ($validator->fails()) {
            return response()->json([
                'response_code' => '422',
                'status'        => 'error',
                'message'       => 'Validation error',
                'errors'        => $validator->errors()
            ], 422);
        }

        $role = Role::where('name', $request->role)->first();
        if (!$role) {
            return response()->json(['status' => 'error', 'message' => 'Rôle invalide'], 400);
        }

$user = User::create([
    'cin'      => $request->cin,
    'name'     => $request->name,
    'email'    => $request->email,
    'password' => Hash::make($request->password),
    'role_id'  => $role->id,
]);


        return response()->json([
            'response_code' => '201',
            'status'        => 'success',
            'message'       => 'User registered successfully',
            'user'          => $user,
        ], 201);
    }

    /** Login user and create token */
    public function login(Request $request)
{
    $request->validate([
        'email'    => 'required|email',
        'password' => 'required|string',
    ]);

    $user = User::with('role')->where('email', $request->email)->first();

    if (!$user || !Hash::check($request->password, $user->password)) {
        return response()->json([
            'response_code' => '401',
            'status' => 'error',
            'message' => 'Unauthorized: Invalid credentials',
        ], 401);
    }

    $token = $user->createToken('AccessToken')->accessToken;

    return response()->json([
        'response_code' => '200',
        'status' => 'success',
        'message' => 'Login successful',
        'user_info' => [
            'id'    => $user->id,
            'cin'   => $user->cin,
            'name'  => $user->name,
            'email' => $user->email,
            'role'  => $user->role ? [
                'id'    => $user->role->id,
                'name'  => $user->role->name,
                'label' => $user->role->label
            ] : null,
        ],
        'token' => $token,
    ]);
}
    /** Get list of users (admin use case) */
    public function userInfo()
    {
        try {
            $users = User::with('role')->latest()->paginate(10);

            return response()->json([
                'response_code' => '200',
                'status'        => 'success',
                'message'       => 'User list retrieved successfully',
                'data_user_list'=> $users,
            ]);
        } catch (\Exception $e) {
            \Log::error($e->getMessage());

            return response()->json([
                'response_code' => '500',
                'status'        => 'error',
                'message'       => 'Failed to get user list',
            ], 500);
        }
    }
}
