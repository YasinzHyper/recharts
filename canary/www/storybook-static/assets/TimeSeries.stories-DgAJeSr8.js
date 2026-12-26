import{R as e}from"./iframe-odmyyXkA.js";import{t as m}from"./Time-CZh6Vidc.js";import{X as s}from"./XAxis-D_LE9NXN.js";import{R as h}from"./zIndexSlice-BGa8c8vQ.js";import{C as g}from"./ComposedChart-Dr99tKxn.js";import{L as x}from"./Line-DCNk5b7S.js";import{t as T,s as A,a as C,b as E,c as M,d as b,e as w,f as D,g as r}from"./diverging-Dlnc71xB.js";import{T as V}from"./Tooltip-4ZDCGCV-.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CsCwOl3m.js";import"./get-DkFe6FfX.js";import"./CartesianAxis-CEngS970.js";import"./tags-1ets24TJ.js";import"./redux-toolkit.esm-st-VCmV0.js";import"./index-1srybQT4.js";import"./index-CE3gbA1c.js";import"./Layer-D4HU0Mm8.js";import"./Text-CbgNmpzC.js";import"./ZIndexLayer-C7wkb09F.js";import"./Label-C8MMZqPe.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-D_0Zh59T.js";import"./types-BWkqFJhF.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-OIAyQ9vH.js";import"./index-CpFVam3b.js";import"./index-DDfaQcMU.js";import"./axisSelectors-BY4MbHx5.js";import"./RechartsWrapper-Dmh6BkgP.js";import"./index-BtLC2Azz.js";import"./fillDefinitions-9eGEexlI.js";import"./CartesianChart-Ba8IT4Dv.js";import"./chartDataContext-Cy2OAzCj.js";import"./CategoricalChart-DSzJhKcE.js";import"./once-Cymp7K-m.js";import"./Curve-D5pazv03.js";import"./step-BokTqpjW.js";import"./path-BBMZd4YL.js";import"./zoomAnimationRegistry-Da7qaJ5-.js";import"./useAnimationId-Cy7FBVNL.js";import"./dataEntryStyles-DVKBAOX2.js";import"./ActivePoints-7mqZlHJa.js";import"./Dot-DEy31QRt.js";import"./Symbols-G-3qTQ2p.js";import"./symbol-BUtRgYTK.js";import"./activeStyles-g7XLZhTA.js";import"./ErrorBarContext-D8_s2xPV.js";import"./SetGraphicalItem-lzHK9JP1.js";import"./useIsDotOffScreen-C_U4rsSA.js";import"./ActiveShapeUtils-Bkbgwws1.js";import"./useEffectiveDataKey-CE1KTdm2.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-DQqKSN54.js";import"./Rectangle-dI_cn6CZ.js";import"./util-Dxo8gN5i.js";import"./Sector-fQiwfjAc.js";const qt={component:s},S={render:t=>e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,domain:["auto","auto"]}),e.createElement(x,{dataKey:"y"}))),args:{data:m}},i={...S,parameters:{controls:{include:["type","scale","domain","data"]}},argTypes:{scale:{options:[void 0,"auto","ordinal","time","point","linear"],control:{type:"radio"}},type:{options:[void 0,"category","number"],control:{type:"radio"}}}},k=r(".%L"),O=r(":%S"),K=r("%I:%M"),R=r("%I %p"),F=r("%a %d"),L=r("%b %d"),W=r("%B"),X=r("%Y");function B(t){return A(t)<t?k(t):C(t)<t?O(t):E(t)<t?K(t):M(t)<t?R(t):b(t)<t?w(t)<t?F(t):L(t):D(t)<t?W(t):X(t)}const a={...S,render:t=>{const p=t.data.map(o=>o.x).map(o=>o.valueOf()),n=T().domain([Math.min(...p),Math.max(...p)]).nice(),v={domain:n.domain().map(o=>o.valueOf()),scale:n,type:"number",ticks:n.ticks(5).map(o=>o.valueOf()),tickFormatter:B};return e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,...v}),e.createElement(x,{dataKey:"y"}),e.createElement(V,null)))},parameters:{controls:{include:["data"]}}},Pt=["DefaultBehaviour","WithD3Scale"];var c,l,u;i.parameters={...i.parameters,docs:{...(c=i.parameters)==null?void 0:c.docs,source:{originalSource:`{
  ...StoryTemplate,
  parameters: {
    controls: {
      include: ['type', 'scale', 'domain', 'data']
    }
  },
  argTypes: {
    scale: {
      options: [undefined, 'auto', 'ordinal', 'time', 'point', 'linear'],
      control: {
        type: 'radio'
      }
    },
    type: {
      options: [undefined, 'category', 'number'],
      control: {
        type: 'radio'
      }
    }
  }
}`,...(u=(l=i.parameters)==null?void 0:l.docs)==null?void 0:u.source}}};var d,f,y;a.parameters={...a.parameters,docs:{...(d=a.parameters)==null?void 0:d.docs,source:{originalSource:`{
  ...StoryTemplate,
  render: (args: Args) => {
    const timeValues = args.data.map(row => row.x);
    // The d3 scaleTime domain requires numeric values
    const numericValues = timeValues.map(time => time.valueOf());
    // With .nice() we extend the domain nicely.
    const timeScale = scaleTime().domain([Math.min(...numericValues), Math.max(...numericValues)]).nice();
    const xAxisArgs: XAxisProps = {
      domain: timeScale.domain().map(date => date.valueOf()),
      // @ts-expect-error we need to wrap the d3 scales in unified interface
      scale: timeScale,
      type: 'number',
      ticks: timeScale.ticks(5).map(date => date.valueOf()),
      tickFormatter: multiFormat
    };
    return <ResponsiveContainer width="100%" height={400}>
        <ComposedChart data={timeData} margin={{
        top: 20,
        right: 20,
        bottom: 20,
        left: 20
      }}>
          <XAxis dataKey="x" {...args} {...xAxisArgs} />
          <Line dataKey="y" />
          <Tooltip />
        </ComposedChart>
      </ResponsiveContainer>;
  },
  parameters: {
    controls: {
      include: ['data']
    }
  }
}`,...(y=(f=a.parameters)==null?void 0:f.docs)==null?void 0:y.source}}};export{i as DefaultBehaviour,a as WithD3Scale,Pt as __namedExportsOrder,qt as default};
