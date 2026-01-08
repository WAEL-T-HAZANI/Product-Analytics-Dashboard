import { seededRandom, randomFloat, gaussian } from './seed';
import type {
  DateRange,
  OverviewMetrics,
  KpiMetric,
  TimeSeriesPoint,
  FunnelStep,
} from './types';

// Generate realistic first names
const FIRST_NAMES = [
  'James', 'Mary', 'John', 'Patricia', 'Robert', 'Jennifer', 'Michael', 'Linda',
  'William', 'Elizabeth', 'David', 'Barbara', 'Richard', 'Susan', 'Joseph', 'Jessica',
  'Thomas', 'Sarah', 'Charles', 'Karen', 'Christopher', 'Nancy', 'Daniel', 'Lisa',
  'Matthew', 'Betty', 'Anthony', 'Margaret', 'Mark', 'Sandra', 'Donald', 'Ashley',
  'Steven', 'Kimberly', 'Paul', 'Emily', 'Andrew', 'Donna', 'Joshua', 'Michelle',
  'Kenneth', 'Carol', 'Kevin', 'Amanda', 'Brian', 'Dorothy', 'George', 'Melissa',
  'Timothy', 'Deborah', 'Ronald', 'Stephanie', 'Edward', 'Rebecca', 'Jason', 'Sharon',
  'Jeffrey', 'Laura', 'Ryan', 'Cynthia', 'Jacob', 'Kathleen', 'Gary', 'Amy',
  'Nicholas', 'Angela', 'Eric', 'Shirley', 'Jonathan', 'Anna', 'Stephen', 'Brenda',
  'Larry', 'Pamela', 'Justin', 'Emma', 'Scott', 'Nicole', 'Brandon', 'Helen',
  'Benjamin', 'Samantha', 'Samuel', 'Katherine', 'Gregory', 'Christine', 'Alexander', 'Debra',
  'Patrick', 'Rachel', 'Frank', 'Carolyn', 'Raymond', 'Janet', 'Jack', 'Virginia',
  'Dennis', 'Maria', 'Jerry', 'Heather', 'Tyler', 'Diane', 'Aaron', 'Julie',
  'Jose', 'Joyce', 'Henry', 'Victoria', 'Adam', 'Kelly', 'Douglas', 'Christina',
  'Nathan', 'Joan', 'Zachary', 'Evelyn', 'Kyle', 'Judith', 'Noah', 'Megan',
  'Ethan', 'Cheryl', 'Jeremy', 'Andrea', 'Walter', 'Hannah', 'Christian', 'Jacqueline',
  'Keith', 'Martha', 'Roger', 'Gloria', 'Terry', 'Teresa', 'Gerald', 'Sara',
  'Harold', 'Janice', 'Sean', 'Marie', 'Austin', 'Julia', 'Carl', 'Grace',
  'Arthur', 'Judy', 'Lawrence', 'Theresa', 'Dylan', 'Madison', 'Jesse', 'Beverly',
  'Jordan', 'Denise', 'Bryan', 'Marilyn', 'Billy', 'Amber', 'Joe', 'Danielle',
  'Bruce', 'Rose', 'Gabriel', 'Brittany', 'Logan', 'Diana', 'Alan', 'Abigail',
  'Juan', 'Jane', 'Wayne', 'Lori', 'Roy', 'Alexis', 'Ralph', 'Tiffany',
  'Randy', 'Kayla', 'Eugene', 'Natalie', 'Vincent', 'Olivia', 'Russell', 'Kristin',
  'Louis', 'Crystal', 'Philip', 'Michelle', 'Bobby', 'Stephanie', 'Johnny', 'Tina',
  'Willie', 'Kathy', 'Albert', 'Rachel', 'Harry', 'Sandra', 'Lawrence', 'Emma',
];

const LAST_NAMES = [
  'Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Garcia', 'Miller', 'Davis',
  'Rodriguez', 'Martinez', 'Hernandez', 'Lopez', 'Wilson', 'Anderson', 'Thomas', 'Taylor',
  'Moore', 'Jackson', 'Martin', 'Lee', 'Thompson', 'White', 'Harris', 'Sanchez',
  'Clark', 'Ramirez', 'Lewis', 'Robinson', 'Walker', 'Young', 'Allen', 'King',
  'Wright', 'Scott', 'Torres', 'Nguyen', 'Hill', 'Flores', 'Green', 'Adams',
  'Nelson', 'Baker', 'Hall', 'Rivera', 'Campbell', 'Mitchell', 'Carter', 'Roberts',
  'Gomez', 'Phillips', 'Evans', 'Turner', 'Diaz', 'Parker', 'Cruz', 'Edwards',
  'Collins', 'Reyes', 'Stewart', 'Morris', 'Morales', 'Murphy', 'Cook', 'Rogers',
  'Gutierrez', 'Ortiz', 'Morgan', 'Cooper', 'Peterson', 'Bailey', 'Reed', 'Kelly',
  'Howard', 'Ramos', 'Kim', 'Cox', 'Ward', 'Richardson', 'Watson', 'Brooks',
  'Chavez', 'Wood', 'James', 'Bennett', 'Gray', 'Mendoza', 'Ruiz', 'Hughes',
  'Price', 'Alvarez', 'Castillo', 'Sanders', 'Patel', 'Myers', 'Long', 'Ross',
  'Foster', 'Jimenez', 'Powell', 'Jenkins', 'Perry', 'Russell', 'Sullivan', 'Bell',
  'Coleman', 'Butler', 'Henderson', 'Barnes', 'Gonzales', 'Fisher', 'Vasquez', 'Simmons',
  'Romero', 'Jordan', 'Patterson', 'Alexander', 'Hamilton', 'Graham', 'Reynolds', 'Griffin',
  'Wallace', 'Moreno', 'West', 'Cole', 'Hayes', 'Bryant', 'Herrera', 'Gibson',
  'Ellis', 'Tran', 'Medina', 'Aguilar', 'Stevens', 'Murray', 'Ford', 'Castro',
  'Marshall', 'Owens', 'Harrison', 'Fernandez', 'Mcdonald', 'Woods', 'Washington', 'Kennedy',
  'Wells', 'Vargas', 'Henry', 'Chen', 'Freeman', 'Webb', 'Tucker', 'Guzman',
  'Burns', 'Crawford', 'Olson', 'Simpson', 'Porter', 'Hunter', 'Gordon', 'Mendez',
  'Silva', 'Shaw', 'Snyder', 'Mason', 'Dixon', 'Munoz', 'Hunt', 'Hicks',
  'Holmes', 'Palmer', 'Wagner', 'Black', 'Robertson', 'Boyd', 'Rose', 'Stone',
  'Salazar', 'Fox', 'Warren', 'Mills', 'Meyer', 'Rice', 'Schmidt', 'Garza',
  'Daniels', 'Ferguson', 'Nichols', 'Stephens', 'Soto', 'Weaver', 'Ryan', 'Gardner',
  'Payne', 'Grant', 'Dunn', 'Kelley', 'Spencer', 'Hawkins', 'Arnold', 'Pierce',
  'Vazquez', 'Hansen', 'Peters', 'Santos', 'Hart', 'Bradley', 'Knight', 'Elliott',
  'Cunningham', 'Duncan', 'Armstrong', 'Hudson', 'Carroll', 'Lane', 'Riley', 'Andrews',
  'Alvarado', 'Ray', 'Delgado', 'Berry', 'Perkins', 'Hoffman', 'Johnston', 'Matthews',
  'Pena', 'Richards', 'Contreras', 'Willis', 'Carpenter', 'Lawrence', 'Sandoval', 'Guerrero',
  'George', 'Chapman', 'Rios', 'Estrada', 'Ortega', 'Watkins', 'Greene', 'Nunez',
  'Wheeler', 'Valdez', 'Harper', 'Lynch', 'Barker', 'Maldonado', 'Zimmerman', 'Vaughn',
  'Frank', 'Mccoy', 'Garrett', 'Bauer', 'Fields', 'Carr', 'Lucas', 'Norman',
  'Obrien', 'Mccarthy', 'Bishop', 'Thornton', 'Mclaughlin', 'Newton', 'Potter', 'Francis',
  'Erickson', 'Mann', 'Horton', 'Shelton', 'Bowman', 'Fuller', 'Welch', 'Parsons',
  'Holland', 'Schneider', 'Mullins', 'Bass', 'Reeves', 'Hoffman', 'Phelps', 'Gross',
  'Patrick', 'Briggs', 'Sharp', 'Bowen', 'Daniel', 'Barber', 'Cummings', 'Hines',
  'Baldwin', 'Griffith', 'Valdez', 'Hubbard', 'Salinas', 'Reeves', 'Warner', 'Stevenson',
  'Burgess', 'Santos', 'Tate', 'Cross', 'Garner', 'Mann', 'Mack', 'Moss',
  'Thornton', 'Dennis', 'Mcgee', 'Farmer', 'Delgado', 'Aguilar', 'Vega', 'Glover',
  'Manning', 'Cohen', 'Harmon', 'Rodgers', 'Robbins', 'Newton', 'Todd', 'Cruz',
  'Blair', 'Higgins', 'Ingram', 'Reese', 'Cannon', 'Strickland', 'Townsend', 'Potter',
  'Goodwin', 'Walton', 'Rowe', 'Hampton', 'Ortega', 'Patton', 'Swanson', 'Joseph',
  'Francis', 'Goodman', 'Maldonado', 'Yates', 'Becker', 'Erickson', 'Hodges', 'Rios',
  'Conner', 'Adkins', 'Webster', 'Norman', 'Malone', 'Hammond', 'Flowers', 'Cobb',
  'Moody', 'Quinn', 'Blake', 'Maxwell', 'Pope', 'Floyd', 'Osborne', 'Paul',
  'Mccarthy', 'Guerrero', 'Lindsey', 'Estrada', 'Sandoval', 'Gibbs', 'Tyler', 'Gross',
  'Fitzgerald', 'Stokes', 'Doyle', 'Sherman', 'Saunders', 'Wise', 'Colon', 'Gill',
  'Alvarado', 'Greer', 'Padilla', 'Simon', 'Waters', 'Nunez', 'Ballard', 'Schwartz',
  'Banks', 'Howell', 'Santos', 'Briggs', 'Franklin', 'Hughes', 'Sharp', 'Dawson',
  'Sanchez', 'Wright', 'Morales', 'Ferguson', 'Ortiz', 'Douglas', 'Harrison', 'Gibson',
  'Wallace', 'Sullivan', 'Woods', 'Cole', 'West', 'Jordan', 'Owens', 'Reynolds',
  'Fisher', 'Ellis', 'Harrison', 'Williamson', 'Montgomery', 'Williamson', 'Johnston', 'Banks',
  'Meyer', 'Bishop', 'Mccoy', 'Howell', 'Alvarez', 'Morrison', 'Hansen', 'Fernandez',
  'Garza', 'Harvey', 'Little', 'Burton', 'Stanley', 'Nguyen', 'George', 'Jacobs',
  'Reid', 'Kim', 'Fuller', 'Lynch', 'Dean', 'Gilbert', 'Garrett', 'Romero',
  'Welch', 'Larson', 'Frazier', 'Burke', 'Hanson', 'Day', 'Mendoza', 'Moreno',
  'Bowman', 'Medina', 'Fowler', 'Brewer', 'Hoffman', 'Carlson', 'Silva', 'Pearson',
  'Holland', 'Douglas', 'Fleming', 'Jensen', 'Vargas', 'Byrd', 'Davidson', 'Hopkins',
  'May', 'Terry', 'Herrera', 'Wade', 'Soto', 'Walters', 'Curtis', 'Neal',
  'Caldwell', 'Mcbride', 'Logan', 'Levy', 'Manning', 'Hodge', 'Shelton', 'Luna',
  'Mcclain', 'Mcbride', 'Hendricks', 'Rocha', 'Lucero', 'Warner', 'Coffey', 'Mclean',
  'Garner', 'Coffey', 'Reid', 'Dickson', 'Chase', 'Bouchard', 'Mclaughlin', 'Marks',
  'Cote', 'Colon', 'Foley', 'Vaughn', 'Cochran', 'Villa', 'Mccall', 'Sanford',
  'Russo', 'Cleary', 'Brock', 'Church', 'Chung', 'Gentry', 'Parks', 'Farley',
  'Daugherty', 'Bernard', 'Ashley', 'Friedman', 'Potts', 'Truong', 'Costa', 'Correa',
  'Blevins', 'Nixon', 'Clements', 'Fry', 'Delarosa', 'Bentley', 'Hahn', 'Middleton',
  'Peck', 'Lucero', 'Boyle', 'Bautista', 'Maddox', 'Roth', 'Tran', 'Huynh',
  'Pham', 'Cheng', 'Kumar', 'Patel', 'Shah', 'Singh', 'Tan', 'Nguyen',
  'Li', 'Wang', 'Zhang', 'Liu', 'Chen', 'Yang', 'Huang', 'Zhao',
  'Wu', 'Zhou', 'Xu', 'Sun', 'Ma', 'Zhu', 'Hu', 'Guo',
  'He', 'Gao', 'Lin', 'Luo', 'Song', 'Tang', 'Han', 'Xiao',
  'Zeng', 'Jiang', 'Pan', 'Cai', 'Cheng', 'Zhuang', 'Deng', 'Feng',
  'Gong', 'Hou', 'Jin', 'Kang', 'Lai', 'Liang', 'Meng', 'Ning',
  'Ouyang', 'Peng', 'Qian', 'Ruan', 'Shen', 'Tian', 'Wan', 'Xie',
  'Yan', 'Yao', 'Ye', 'Yin', 'Yuan', 'Yue', 'Zhai', 'Zheng',
];

const COUNTRIES = [
  'United States', 'United Kingdom', 'Canada', 'Australia', 'Germany', 'France', 'Spain', 'Italy',
  'Netherlands', 'Sweden', 'Norway', 'Denmark', 'Finland', 'Belgium', 'Switzerland', 'Austria',
  'Ireland', 'Poland', 'Portugal', 'Greece', 'Czech Republic', 'Romania', 'Hungary', 'Bulgaria',
  'Croatia', 'Slovakia', 'Slovenia', 'Estonia', 'Latvia', 'Lithuania', 'Japan', 'South Korea',
  'China', 'India', 'Singapore', 'Hong Kong', 'Taiwan', 'Thailand', 'Malaysia', 'Indonesia',
  'Philippines', 'Vietnam', 'New Zealand', 'Brazil', 'Mexico', 'Argentina', 'Chile', 'Colombia',
  'Peru', 'Venezuela', 'South Africa', 'Egypt', 'Nigeria', 'Kenya', 'Morocco', 'Israel',
  'United Arab Emirates', 'Saudi Arabia', 'Turkey', 'Russia', 'Ukraine', 'Belarus', 'Kazakhstan',
];

const CHANNELS = ['Organic', 'Paid', 'Referral', 'Social', 'Email'];

// Helper to get date N days ago
function daysAgo(days: number): Date {
  const date = new Date();
  date.setDate(date.getDate() - days);
  return date;
}

// Helper to get date range for a period
export function getDateRange(period: '7d' | '30d' | '90d' | 'custom', custom?: DateRange): DateRange {
  const end = new Date();
  end.setHours(23, 59, 59, 999);

  let start: Date;
  switch (period) {
    case '7d':
      start = daysAgo(7);
      break;
    case '30d':
      start = daysAgo(30);
      break;
    case '90d':
      start = daysAgo(90);
      break;
    case 'custom':
      if (!custom) {
        start = daysAgo(30);
      } else {
        return custom;
      }
      break;
    default:
      start = daysAgo(30);
  }

  start.setHours(0, 0, 0, 0);
  return { start, end };
}

// Generate overview KPIs
export function generateOverviewMetrics(dateRange: DateRange): OverviewMetrics {
  const days = Math.ceil((dateRange.end.getTime() - dateRange.start.getTime()) / (1000 * 60 * 60 * 24));
  const previousStart = new Date(dateRange.start);
  previousStart.setDate(previousStart.getDate() - days);
  const previousEnd = new Date(dateRange.start);

  // Use date range as seed for consistency
  const seed = dateRange.start.getTime() + dateRange.end.getTime();
  const rng = seededRandom(seed);

  // MRR: Base around $125k, with growth trend
  const baseMrr = 125000;
  const growthFactor = 1 + (days / 365) * 0.15; // 15% annual growth
  const currentMrr = baseMrr * growthFactor * (0.95 + rng.next() * 0.1);
  const previousMrr = baseMrr * (0.95 + rng.next() * 0.1);
  const mrrDelta = ((currentMrr - previousMrr) / previousMrr) * 100;

  // Active Users: Base around 8500, correlates with MRR
  const baseUsers = 8500;
  const currentUsers = Math.round(baseUsers * growthFactor * (0.92 + rng.next() * 0.16));
  const previousUsers = Math.round(baseUsers * (0.92 + rng.next() * 0.16));
  const usersDelta = ((currentUsers - previousUsers) / previousUsers) * 100;

  // Conversion Rate: 2.5-4.5% range
  const currentConversion = 2.5 + rng.next() * 2.0;
  const previousConversion = 2.3 + rng.next() * 2.2;
  const conversionDelta = currentConversion - previousConversion;

  // Churn Rate: 1.5-3.5% range (lower is better)
  const currentChurn = 1.5 + rng.next() * 2.0;
  const previousChurn = 1.8 + rng.next() * 2.0;
  const churnDelta = currentChurn - previousChurn; // negative is good

  return {
    mrr: {
      value: Math.round(currentMrr),
      previousValue: Math.round(previousMrr),
      delta: mrrDelta,
      trend: mrrDelta > 0 ? 'up' : mrrDelta < 0 ? 'down' : 'neutral',
    },
    activeUsers: {
      value: currentUsers,
      previousValue: previousUsers,
      delta: usersDelta,
      trend: usersDelta > 0 ? 'up' : usersDelta < 0 ? 'down' : 'neutral',
    },
    conversionRate: {
      value: Number(currentConversion.toFixed(2)),
      previousValue: Number(previousConversion.toFixed(2)),
      delta: conversionDelta,
      trend: conversionDelta > 0 ? 'up' : conversionDelta < 0 ? 'down' : 'neutral',
    },
    churn: {
      value: Number(currentChurn.toFixed(2)),
      previousValue: Number(previousChurn.toFixed(2)),
      delta: churnDelta,
      trend: churnDelta < 0 ? 'up' : churnDelta > 0 ? 'down' : 'neutral', // inverted: lower churn is better
    },
  };
}

// Generate time series data
export function generateTimeSeries(
  metric: 'users' | 'revenue' | 'sessions',
  dateRange: DateRange
): TimeSeriesPoint[] {
  const points: TimeSeriesPoint[] = [];
  const start = new Date(dateRange.start);
  const end = new Date(dateRange.end);
  const seed = dateRange.start.getTime() + metric.charCodeAt(0);

  const rng = seededRandom(seed);

  let currentDate = new Date(start);
  let baseValue: number;
  let trend: number;

  switch (metric) {
    case 'users':
      baseValue = 8000;
      trend = 1.0003; // Slight daily growth
      break;
    case 'revenue':
      baseValue = 4000; // Daily revenue
      trend = 1.0004;
      break;
    case 'sessions':
      baseValue = 25000; // Sessions > users
      trend = 1.0002;
      break;
  }

  while (currentDate <= end) {
    // Add trend
    baseValue *= trend;

    // Add weekly seasonality (lower on weekends)
    const dayOfWeek = currentDate.getDay();
    const weekendFactor = dayOfWeek === 0 || dayOfWeek === 6 ? 0.85 : 1.0;

    // Add random variation (gaussian noise)
    const noise = gaussian(0, baseValue * 0.08);
    const value = Math.max(0, Math.round(baseValue * weekendFactor + noise));

    points.push({
      date: new Date(currentDate),
      value,
    });

    currentDate.setDate(currentDate.getDate() + 1);
  }

  return points;
}

// Generate conversion funnel
export function generateFunnel(dateRange: DateRange): FunnelStep[] {
  const seed = dateRange.start.getTime();
  const rng = seededRandom(seed);

  // Base numbers that make sense
  const visits = 125000 + rng.nextInt(-10000, 10000);
  const signups = Math.round(visits * (0.025 + rng.next() * 0.02)); // 2.5-4.5% conversion
  const activated = Math.round(signups * (0.65 + rng.next() * 0.15)); // 65-80% activation
  const paid = Math.round(activated * (0.35 + rng.next() * 0.15)); // 35-50% paid conversion

  return [
    {
      label: 'Visits',
      value: visits,
      dropoff: 0,
    },
    {
      label: 'Signups',
      value: signups,
      dropoff: ((visits - signups) / visits) * 100,
    },
    {
      label: 'Activated',
      value: activated,
      dropoff: ((signups - activated) / signups) * 100,
    },
    {
      label: 'Paid',
      value: paid,
      dropoff: ((activated - paid) / activated) * 100,
    },
  ];
}

