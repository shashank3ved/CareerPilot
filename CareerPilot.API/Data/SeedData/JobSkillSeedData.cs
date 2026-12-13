
using Microsoft.EntityFrameworkCore;
using CareerPilot.API.Models;

namespace CareerPilot.API.Data.SeedData;

public static class JobSkillSeedData
{
    public static void Seed(ModelBuilder modelBuilder)
    {
        modelBuilder.Entity<JobSkill>().HasData(
            // .NET Developer
            new JobSkill { JobId = 1, SkillId = 1 },
            new JobSkill { JobId = 1, SkillId = 7 },
            new JobSkill { JobId = 1, SkillId = 5 },
            new JobSkill { JobId = 1, SkillId = 15 },

            // Java Developer
            new JobSkill { JobId = 2, SkillId = 2 },
            new JobSkill { JobId = 2, SkillId = 5 },
            new JobSkill { JobId = 2, SkillId = 13 },

            // Frontend Developer
            new JobSkill { JobId = 3, SkillId = 4 },
            new JobSkill { JobId = 3, SkillId = 8 },
            new JobSkill { JobId = 3, SkillId = 9 },
            new JobSkill { JobId = 3, SkillId = 10 },

            // Python Developer
            new JobSkill { JobId = 4, SkillId = 3 },
            new JobSkill { JobId = 4, SkillId = 5 },

            // Full Stack Developer
            new JobSkill { JobId = 5, SkillId = 4 },
            new JobSkill { JobId = 5, SkillId = 8 },
            new JobSkill { JobId = 5, SkillId = 14 },

            // ASP.NET Core Developer
            new JobSkill { JobId = 6, SkillId = 1 },
            new JobSkill { JobId = 6, SkillId = 7 },
            new JobSkill { JobId = 6, SkillId = 15 },

            // Backend Developer Intern
            new JobSkill { JobId = 7, SkillId = 1 },
            new JobSkill { JobId = 7, SkillId = 5 },
            new JobSkill { JobId = 7, SkillId = 14 },

            // Angular Developer
            new JobSkill { JobId = 8, SkillId = 4 },
            new JobSkill { JobId = 8, SkillId = 8 },
            new JobSkill { JobId = 8, SkillId = 10 },

            // Software Engineer
            new JobSkill { JobId = 9, SkillId = 13 },
            new JobSkill { JobId = 9, SkillId = 2 },
            new JobSkill { JobId = 9, SkillId = 5 },

            // SQL Developer
            new JobSkill { JobId = 10, SkillId = 5 },
            new JobSkill { JobId = 10, SkillId = 6 },

            // C# Developer Intern
            new JobSkill { JobId = 11, SkillId = 1 },
            new JobSkill { JobId = 11, SkillId = 13 },
            new JobSkill { JobId = 11, SkillId = 7 },

            // API Developer
            new JobSkill { JobId = 12, SkillId = 1 },
            new JobSkill { JobId = 12, SkillId = 7 },
            new JobSkill { JobId = 12, SkillId = 14 },

            // Junior Java Developer
            new JobSkill { JobId = 13, SkillId = 2 },
            new JobSkill { JobId = 13, SkillId = 13 },
            new JobSkill { JobId = 13, SkillId = 5 },

            // Web Developer Intern
            new JobSkill { JobId = 14, SkillId = 9 },
            new JobSkill { JobId = 14, SkillId = 10 },
            new JobSkill { JobId = 14, SkillId = 4 },
            new JobSkill { JobId = 14, SkillId = 8 },

            // Python Backend Developer
            new JobSkill { JobId = 15, SkillId = 3 },
            new JobSkill { JobId = 15, SkillId = 5 },
            new JobSkill { JobId = 15, SkillId = 14 },

            // Database Developer
            new JobSkill { JobId = 16, SkillId = 5 },
            new JobSkill { JobId = 16, SkillId = 6 },

            // Junior .NET Developer
            new JobSkill { JobId = 17, SkillId = 1 },
            new JobSkill { JobId = 17, SkillId = 7 },
            new JobSkill { JobId = 17, SkillId = 15 },

            // Java Developer Intern
            new JobSkill { JobId = 18, SkillId = 2 },
            new JobSkill { JobId = 18, SkillId = 13 },
            new JobSkill { JobId = 18, SkillId = 5 },

            // Software Developer
            new JobSkill { JobId = 19, SkillId = 13 },
            new JobSkill { JobId = 19, SkillId = 2 },
            new JobSkill { JobId = 19, SkillId = 5 },

            // Full Stack Developer Intern
            new JobSkill { JobId = 20, SkillId = 4 },
            new JobSkill { JobId = 20, SkillId = 8 },
            new JobSkill { JobId = 20, SkillId = 14 }
        );
    }
}
