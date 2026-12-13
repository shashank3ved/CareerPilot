using Microsoft.EntityFrameworkCore;
using CareerPilot.API.Models;

namespace CareerPilot.API.Data.SeedData;

public static class SkillSeedData
{
    public static void Seed(ModelBuilder modelBuilder)
    {
        modelBuilder.Entity<Skill>().HasData(
            new Skill { Id = 1, Name = "C#", Category = "Programming" },
            new Skill { Id = 2, Name = "Java", Category = "Programming" },
            new Skill { Id = 3, Name = "Python", Category = "Programming" },
            new Skill { Id = 4, Name = "JavaScript", Category = "Programming" },
            new Skill { Id = 5, Name = "SQL", Category = "Database" },
            new Skill { Id = 6, Name = "MySQL", Category = "Database" },
            new Skill { Id = 7, Name = "ASP.NET Core", Category = "Framework" },
            new Skill { Id = 8, Name = "Angular", Category = "Framework" },
            new Skill { Id = 9, Name = "HTML", Category = "Frontend" },
            new Skill { Id = 10, Name = "CSS", Category = "Frontend" },
            new Skill { Id = 11, Name = "Git", Category = "Tools" },
            new Skill { Id = 12, Name = "Data Structures", Category = "Computer Science" },
            new Skill { Id = 13, Name = "OOP", Category = "Computer Science" },
            new Skill { Id = 14, Name = "REST API", Category = "Backend" },
            new Skill { Id = 15, Name = "Entity Framework Core", Category = "Framework" }
        );
    }
}