using System;
using System.Collections.Generic;

namespace Postgres_DatabaseFirst.Models;

public partial class customer_demographic
{
    public char customer_type_id { get; set; }

    public string? customer_desc { get; set; }

    public virtual ICollection<customer> customers { get; set; } = new List<customer>();
}
