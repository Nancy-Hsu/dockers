using System;
using System.Collections.Generic;

namespace Postgres_DatabaseFirst.Models;

public partial class territory
{
    public string territory_id { get; set; } = null!;

    public char territory_description { get; set; }

    public short region_id { get; set; }

    public virtual region region { get; set; } = null!;

    public virtual ICollection<employee> employees { get; set; } = new List<employee>();
}
