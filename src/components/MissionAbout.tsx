// Enhanced by AI on 2025-08-08T15:29:31.711Z
// Section: about
// Category: about

import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { 
  Target, 
  Users, 
  Award, 
  Globe,
  ArrowRight,
  Quote,
  Star,
  TrendingUp,
  Heart,
  Lightbulb,
  Factory,
  Settings,
  BarChart,
  Workflow
} from "lucide-react"
import Link from "next/link"

export default function About() {
  const values = [
    {
      icon: Factory,
      title: "Manufacturing Excellence",
      description: "I help manufacturers optimize their SAP systems to achieve operational excellence and streamline production processes."
    },
    {
      icon: Settings,
      title: "Technical Expertise",
      description: "With deep knowledge of SAP Manufacturing modules, I deliver solutions that address complex production challenges."
    },
    {
      icon: Heart,
      title: "Client-Focused",
      description: "Your business goals drive every project. I work closely with your team to ensure solutions align with your specific needs."
    },
    {
      icon: BarChart,
      title: "Results-Driven",
      description: "I focus on delivering measurable improvements in efficiency, quality, and cost reduction for manufacturing operations."
    }
  ]

  const stats = [
    { value: "15+", label: "Years Experience", icon: Award },
    { value: "50+", label: "Successful Projects", icon: Users },
    { value: "98%", label: "Client Retention", icon: TrendingUp },
    { value: "12+", label: "Industries Served", icon: Globe }
  ]

  const expertise = [
    {
      name: "SAP PP/DS",
      role: "Production Planning",
      image: "PP",
      bio: "Expert implementation of Production Planning and Detailed Scheduling modules for optimized manufacturing."
    },
    {
      name: "SAP MES",
      role: "Manufacturing Execution", 
      image: "ME",
      bio: "Seamless integration between shop floor operations and business systems for real-time visibility."
    },
    {
      name: "SAP QM",
      role: "Quality Management",
      image: "QM",
      bio: "Implementation of quality control processes to ensure consistent product excellence."
    },
    {
      name: "SAP S/4HANA",
      role: "Digital Core",
      image: "S4",
      bio: "Migration and optimization of manufacturing processes in the latest SAP S/4HANA environment."
    }
  ]

  return (
    <section className="py-24 bg-gradient-to-b from-background to-muted/20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Badge variant="outline" className="mb-4 px-4 py-2">
            SAP Manufacturing Expert
          </Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            Transforming Manufacturing with
            <span className="block bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
              SAP Excellence
            </span>
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Independent SAP consultant specializing in manufacturing solutions that optimize 
            production processes, reduce costs, and drive operational excellence.
          </p>
        </div>

        {/* Story Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
          <div className="space-y-6">
            <h3 className="text-2xl font-bold">My Approach</h3>
            <div className="space-y-4 text-muted-foreground">
              <p>
                With over 15 years of experience in SAP Manufacturing implementations, I bring 
                deep technical expertise and industry knowledge to every project.
              </p>
              <p>
                I understand the unique challenges manufacturers face - from production planning 
                and shop floor execution to quality management and supply chain integration.
              </p>
              <p>
                My goal is to help your business leverage SAP's full potential to create 
                streamlined, efficient manufacturing operations that drive competitive advantage.
              </p>
            </div>
            <Link href="/services">
              <Button className="group">
                Explore My Services
                <ArrowRight className="ml-2 size-4 transition-transform group-hover:translate-x-1" />
              </Button>
            </Link>
          </div>
          
          <div className="relative">
            <Card className="border-border/50 overflow-hidden">
              <CardContent className="p-0">
                <div className="aspect-video bg-gradient-to-br from-primary/20 via-background to-accent/20 flex items-center justify-center">
                  <div className="text-center space-y-4">
                    <div className="size-16 mx-auto rounded-full bg-primary/20 flex items-center justify-center">
                      <Quote className="size-8 text-primary" />
                    </div>
                    <blockquote className="text-lg font-medium max-w-sm">
                      "I believe in creating SAP solutions that work for your people, not the other way around."
                    </blockquote>
                    <cite className="text-sm text-muted-foreground">- John Smith, SAP Manufacturing Consultant</cite>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          {stats.map((stat, index) => {
            const Icon = stat.icon
            return (
              <Card key={index} className="text-center border-border/50 hover:border-primary/20 transition-colors">
                <CardContent className="p-6">
                  <div className="size-12 mx-auto mb-4 rounded-full bg-primary/10 flex items-center justify-center">
                    <Icon className="size-6 text-primary" />
                  </div>
                  <div className="text-3xl font-bold mb-2">{stat.value}</div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </CardContent>
              </Card>
            )
          })}
        </div>

        {/* Values */}
        <div className="mb-20">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h3 className="text-3xl font-bold mb-4">My Approach</h3>
            <p className="text-muted-foreground">
              The principles that guide my consulting practice and ensure client success.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {values.map((value, index) => {
              const Icon = value.icon
              return (
                <Card key={index} className="border-border/50 hover:border-primary/20 transition-all duration-300 group">
                  <CardContent className="p-8">
                    <div className="flex items-start gap-4">
                      <div className="size-12 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                        <Icon className="size-6 text-primary" />
                      </div>
                      <div className="flex-1">
                        <h4 className="text-xl font-semibold mb-3">{value.title}</h4>
                        <p className="text-muted-foreground leading-relaxed">
                          {value.description}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>

        {/* Expertise Areas */}
        <div className="text-center">
          <div className="max-w-2xl mx-auto mb-12">
            <h3 className="text-3xl font-bold mb-4">Areas of Expertise</h3>
            <p className="text-muted-foreground">
              Specialized SAP Manufacturing solutions to address your most complex challenges.
            </p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
            {expertise.map((area, index) => (
              <Card key={index} className="border-border/50 hover:border-primary/20 transition-all duration-300 group">
                <CardContent className="p-6 text-center">
                  <div className="size-20 mx-auto mb-4 rounded-full bg-gradient-to-br from-primary to-primary/60 flex items-center justify-center text-primary-foreground font-bold text-xl">
                    {area.image}
                  </div>
                  <h4 className="font-semibold mb-1">{area.name}</h4>
                  <p className="text-sm text-primary mb-3">{area.role}</p>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {area.bio}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="flex justify-center">
            <Link href="/services">
              <Button variant="outline" className="group">
                View All Services
                <ArrowRight className="ml-2 size-4 transition-transform group-hover:translate-x-1" />
              </Button>
            </Link>
          </div>
        </div>

        {/* Testimonial */}
        <div className="mt-20">
          <Card className="border-primary/20 bg-gradient-to-br from-primary/5 to-accent/5">
            <CardContent className="p-8 lg:p-12 text-center">
              <div className="flex justify-center mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="size-5 text-primary fill-current" />
                ))}
              </div>
              <blockquote className="text-xl lg:text-2xl font-medium mb-6 max-w-3xl mx-auto">
                "John's expertise in SAP Manufacturing transformed our production operations. 
                His solutions reduced our lead times by 30% and improved quality metrics across all production lines."
              </blockquote>
              <div className="flex items-center justify-center gap-4">
                <div className="size-12 rounded-full bg-gradient-to-br from-secondary to-accent flex items-center justify-center text-secondary-foreground font-bold">
                  RM
                </div>
                <div className="text-left">
                  <div className="font-semibold">Robert Miller</div>
                  <div className="text-sm text-muted-foreground">Operations Director, Global Manufacturing Inc.</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}