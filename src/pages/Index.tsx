
import { useNavigate } from "react-router-dom";
import PageLayout from "@/components/layout/PageLayout";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import ContentCard from "@/components/content/ContentCard";
import MediaPreview from "@/components/content/MediaPreview";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const Index = () => {
  const navigate = useNavigate();

  // Mock data
  const featuredStories = [
    {
      id: 1,
      title: "Navigating the Pacific: A Solo Sailor's Journey",
      description: "The trials and triumphs of a 3-month solo sailing expedition",
      author: { name: "Alex Morgan", initials: "AM" },
      date: "May 2, 2025",
      mediaType: "image" as const,
      mediaSrc: "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2340&q=80"
    },
    {
      id: 2,
      title: "Coastal Wildlife: Capturing the Ocean's Magic",
      description: "Documenting marine life encounters on the Atlantic coast",
      author: { name: "Sarah Chen", initials: "SC" },
      date: "April 28, 2025",
      mediaType: "video" as const,
      mediaSrc: "https://player.vimeo.com/external/368763065.sd.mp4?s=13ad74633653140951b0f952caa18ced1318c063&profile_id=164&oauth2_token_id=57447761"
    },
    {
      id: 3,
      title: "Maritime History Podcast: Evolution of Navigation",
      description: "Exploring the fascinating evolution of maritime navigation techniques",
      author: { name: "David Wilson", initials: "DW" },
      date: "April 25, 2025",
      mediaType: "audio" as const,
      mediaSrc: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3"
    }
  ];

  const recentPosts = [
    {
      id: 4,
      title: "Sailing Through Storms: Safety Protocols",
      author: { name: "Emma Roberts", initials: "ER" },
      date: "May 1, 2025"
    },
    {
      id: 5,
      title: "Maintenance Tips for Wooden Vessels",
      author: { name: "Michael Brown", initials: "MB" },
      date: "April 30, 2025"
    },
    {
      id: 6,
      title: "Great Sailing Routes for Beginners",
      author: { name: "Jessica Taylor", initials: "JT" },
      date: "April 29, 2025"
    }
  ];

  const upcomingEvents = [
    {
      id: 7,
      title: "Virtual Sailing Summit 2025",
      date: "May 15-17, 2025",
      description: "Global online conference for sailing enthusiasts"
    },
    {
      id: 8,
      title: "Coastal Cleanup Initiative",
      date: "May 22, 2025",
      description: "Join fellow sailors in cleaning our coastal waters"
    },
    {
      id: 9,
      title: "Navigational Techniques Workshop",
      date: "June 5, 2025",
      description: "Learn advanced navigation from experienced sailors"
    }
  ];

  return (
    <PageLayout>
      {/* Hero Section */}
      <section className="relative py-12 mb-8 rounded-lg overflow-hidden wave-bg">
        <div className="container mx-auto px-4 text-white">
          <div className="max-w-2xl">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Welcome to SailorsHub</h1>
            <p className="text-xl mb-6">
              Connect with fellow sailors, share your maritime adventures, and find support in our growing community.
            </p>
            <div className="flex flex-wrap gap-3">
              <Button 
                size="lg" 
                variant="default" 
                className="bg-white text-navy hover:bg-sand"
                onClick={() => navigate("/register")}
              >
                Join the Community
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                className="border-white text-white hover:bg-white/20"
                onClick={() => navigate("/chronicles")}
              >
                Explore Stories
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Content */}
      <section className="mb-12">
        <h2 className="text-2xl font-bold mb-6 pb-2 border-b">Featured Chronicles</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredStories.map((story) => (
            <ContentCard
              key={story.id}
              title={story.title}
              description={story.description}
              author={story.author}
              date={story.date}
              className="h-full"
            >
              <MediaPreview
                type={story.mediaType}
                src={story.mediaSrc}
                aspectRatio="video"
                className="mb-4"
              />
              <p className="text-sm line-clamp-3">
                Experience the journey through the eyes of our community members. Click to read the full story.
              </p>
            </ContentCard>
          ))}
        </div>
        <div className="mt-6 text-center">
          <Button 
            variant="outline" 
            className="border-ocean text-ocean hover:bg-ocean/10"
            onClick={() => navigate("/chronicles")}
          >
            View All Chronicles
          </Button>
        </div>
      </section>

      {/* Community & Updates */}
      <section className="mb-12 grid md:grid-cols-2 gap-8">
        <div>
          <h2 className="text-2xl font-bold mb-6 pb-2 border-b">Recent Discussions</h2>
          <div className="space-y-4">
            {recentPosts.map((post) => (
              <Card key={post.id} className="hover:shadow-md transition-all cursor-pointer">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-semibold">{post.title}</h3>
                      <div className="flex items-center mt-2 text-sm text-muted-foreground">
                        <span>{post.author.name}</span>
                        <span className="mx-2">•</span>
                        <span>{post.date}</span>
                      </div>
                    </div>
                    <Button variant="ghost" size="sm">Read</Button>
                  </div>
                </CardContent>
              </Card>
            ))}
            <Button 
              variant="link" 
              className="text-ocean hover:text-ocean-dark pl-0"
              onClick={() => navigate("/forum")}
            >
              Visit the Forum →
            </Button>
          </div>
        </div>
        
        <div>
          <h2 className="text-2xl font-bold mb-6 pb-2 border-b">Community Calendar</h2>
          <div className="space-y-4">
            {upcomingEvents.map((event) => (
              <Card key={event.id} className="hover:shadow-md transition-all cursor-pointer">
                <CardContent className="p-4">
                  <h3 className="font-semibold">{event.title}</h3>
                  <p className="text-sm text-muted-foreground mt-1">{event.date}</p>
                  <p className="text-sm mt-2">{event.description}</p>
                </CardContent>
              </Card>
            ))}
            <Button 
              variant="link" 
              className="text-ocean hover:text-ocean-dark pl-0"
              onClick={() => navigate("/events")}
            >
              View All Events →
            </Button>
          </div>
        </div>
      </section>

      {/* Support Resources */}
      <section className="mb-12">
        <h2 className="text-2xl font-bold mb-6 pb-2 border-b">Support & Resources</h2>
        <Tabs defaultValue="support">
          <TabsList className="mb-6">
            <TabsTrigger value="support">Support Platform</TabsTrigger>
            <TabsTrigger value="resources">Resources</TabsTrigger>
            <TabsTrigger value="report">Report an Issue</TabsTrigger>
          </TabsList>
          <TabsContent value="support" className="bg-white p-6 rounded-lg shadow-sm">
            <h3 className="text-xl font-semibold mb-3">Sailors Support Platform</h3>
            <p className="mb-4">A secure environment for sailors to share experiences, seek advice, and find solutions privately.</p>
            <Button 
              className="bg-ocean hover:bg-ocean-dark"
              onClick={() => navigate("/platform")}
            >
              Visit Support Platform
            </Button>
          </TabsContent>
          <TabsContent value="resources" className="bg-white p-6 rounded-lg shadow-sm">
            <h3 className="text-xl font-semibold mb-3">Essential Sailing Resources</h3>
            <p className="mb-4">Access guides, tutorials, and educational content for sailors of all experience levels.</p>
            <Button 
              className="bg-ocean hover:bg-ocean-dark"
              onClick={() => navigate("/resources")}
            >
              Browse Resources
            </Button>
          </TabsContent>
          <TabsContent value="report" className="bg-white p-6 rounded-lg shadow-sm">
            <h3 className="text-xl font-semibold mb-3">Report a Concern</h3>
            <p className="mb-4">Report harassment, inappropriate content, or other issues that require administrative attention.</p>
            <Button 
              className="bg-ocean hover:bg-ocean-dark"
              onClick={() => navigate("/concern")}
            >
              File a Report
            </Button>
          </TabsContent>
        </Tabs>
      </section>

      {/* Call to Action */}
      <section className="bg-navy rounded-lg text-white p-8 text-center">
        <h2 className="text-3xl font-bold mb-4">Join Our Sailing Community Today</h2>
        <p className="text-lg mb-6 max-w-2xl mx-auto">
          Connect with thousands of sailors worldwide, share your experiences, and contribute to a supportive maritime community.
        </p>
        <Button 
          size="lg" 
          className="bg-seafoam hover:bg-seafoam-light text-navy"
          onClick={() => navigate("/register")}
        >
          Sign Up Now
        </Button>
      </section>
    </PageLayout>
  );
};

export default Index;
