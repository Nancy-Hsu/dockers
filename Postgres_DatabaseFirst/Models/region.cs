using System;
using System.Collections.Generic;

namespace Postgres_DatabaseFirst.Models;

public partial class region
{
    public short region_id { get; set; }

    public char region_description { get; set; }

    public virtual ICollection<territory> territories { get; set; } = new List<territory>();
}
