using CareerPilot.API.Data;
using CareerPilot.API.Interfaces;
using CareerPilot.API.Models;
using CareerPilot.API.DTOs.Auth;
using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;
using CareerPilot.API.Helpers;

namespace CareerPilot.API.Services;

public class AuthService : IAuthService
{
    private readonly ApplicationDbContext _context;
    private readonly IPasswordHasher<AppUser> _passwordHasher;
    private readonly JwtTokenService _jwtTokenService;
    private readonly JwtSettings _jwtSettings;

    public AuthService(
        ApplicationDbContext context,
        IPasswordHasher<AppUser> passwordHasher,
        JwtTokenService jwtTokenService,
        JwtSettings jwtSettings)
    {
        _context = context;
        _passwordHasher = passwordHasher;
        _jwtTokenService = jwtTokenService;
        _jwtSettings = jwtSettings;
    }

    public async Task<RegisterResponseDto> RegisterAsync(RegisterRequestDto request)
    {
        string email = request.Email.Trim().ToLowerInvariant();

        bool emailExists = await _context.AppUsers
            .AnyAsync(u => u.Email == email);

        if (emailExists)
        {
            throw new ConflictException("Email is already registered.");
        }
        var user = new AppUser
        {
            FullName = request.FullName.Trim(),
            Email = email,
            CollegeName = request.CollegeName?.Trim(),
            GraduationYear = request.GraduationYear,
            CreatedAt = DateTime.UtcNow
        };
        user.PasswordHash = _passwordHasher.HashPassword(user, request.Password);

        _context.AppUsers.Add(user);

        await _context.SaveChangesAsync();

        return new RegisterResponseDto
        {
            Id = user.Id,
            FullName = user.FullName,
            Email = user.Email,
            Message = "Registration successful."
        };
    }


    public async Task<AuthLoginResultDto> LoginAsync(LoginRequestDto request)
    {
        string email = request.Email.Trim().ToLowerInvariant();

        var user = await _context.AppUsers
            .FirstOrDefaultAsync(u => u.Email == email);

        if (user == null)
        {
            throw new UnauthorizedException("Invalid email or password.");
        }

        var passwordResult = _passwordHasher.VerifyHashedPassword(
            user,
            user.PasswordHash,
            request.Password
        );

        if (passwordResult == PasswordVerificationResult.Failed)
        {
            throw new UnauthorizedException("Invalid email or password.");
        }

        var (token, expiresAt) = _jwtTokenService.GenerateAccessToken(user);

        string refreshToken = RefreshTokenHelper.GenerateToken();

        var refreshTokenEntity = new UserRefreshToken
        {
            UserId = user.Id,
            TokenHash = RefreshTokenHelper.HashToken(refreshToken),
            FamilyId = Guid.NewGuid(),
            CreatedAt = DateTime.UtcNow,
            ExpiresAt = DateTime.UtcNow.AddDays(
                _jwtSettings.RefreshTokenExpiryDays
            )
        };

        _context.UserRefreshTokens.Add(refreshTokenEntity);

        await _context.SaveChangesAsync();        

        return new AuthLoginResultDto
        {
            LoginResponse = new LoginResponseDto
            {
                AccessToken = token,
                ExpiresAt = expiresAt,

                User = new UserInfoDto
                {
                    Id = user.Id,
                    FullName = user.FullName,
                    Email = user.Email
                }
            },

            RefreshToken = refreshToken
        };
    }


    public async Task<AuthRefreshResultDto> RefreshTokenAsync(string refreshToken)
    {
        string tokenHash = RefreshTokenHelper.HashToken(refreshToken);

        var existingToken = await _context.UserRefreshTokens
            .Include(rt => rt.User)
            .FirstOrDefaultAsync(rt => rt.TokenHash == tokenHash);

        if (existingToken == null)
            throw new UnauthorizedException("Invalid refresh token.");

        if (existingToken.RevokedAt != null)
        {
            var activeTokens = await _context.UserRefreshTokens
                .Where(rt => rt.FamilyId == existingToken.FamilyId && rt.RevokedAt == null)
                .ToListAsync();

            foreach (var token in activeTokens)
            {
                token.RevokedAt = DateTime.UtcNow;
            }

            await _context.SaveChangesAsync();

            throw new UnauthorizedException("Refresh token reuse detected.");
        }

        if (existingToken.ExpiresAt <= DateTime.UtcNow)
            throw new UnauthorizedException("Refresh token has expired.");

        // Generate a new access token
        var (accessToken, expiresAt) =
            _jwtTokenService.GenerateAccessToken(existingToken.User);

        // Generate a new refresh token
        string newRefreshToken = RefreshTokenHelper.GenerateToken();

        // Revoke the old refresh token
        existingToken.RevokedAt = DateTime.UtcNow;

        // Save the new refresh token in the same family
        var newTokenEntity = new UserRefreshToken
        {
            UserId = existingToken.UserId,
            TokenHash = RefreshTokenHelper.HashToken(newRefreshToken),
            FamilyId = existingToken.FamilyId,
            CreatedAt = DateTime.UtcNow,
            ExpiresAt = DateTime.UtcNow.AddDays(
                _jwtSettings.RefreshTokenExpiryDays
            )
        };

        _context.UserRefreshTokens.Add(newTokenEntity);
        await _context.SaveChangesAsync();

        return new AuthRefreshResultDto
        {
            RefreshResponse = new RefreshResponseDto
            {
                AccessToken = accessToken,
                ExpiresAt = expiresAt
            },
            RefreshToken = newRefreshToken
        };
    }


    public async Task LogoutAsync(string? refreshToken)
    {
        if (string.IsNullOrEmpty(refreshToken)) return;

        string tokenHash = RefreshTokenHelper.HashToken(refreshToken);

        var existingToken = await _context.UserRefreshTokens
            .FirstOrDefaultAsync(rt => rt.TokenHash == tokenHash);

        if (existingToken == null || existingToken.RevokedAt != null)
            return;

        existingToken.RevokedAt = DateTime.UtcNow;

        await _context.SaveChangesAsync();
    }
}